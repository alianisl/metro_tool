// A small animated-GIF writer (GIF89a) for the Record button.
//
//   const gif = createGIF(width, height);
//   gif.addFrame(rgba, delay_ms);   // rgba = ImageData.data, delay = how long it stays up
//   const bytes = gif.finish();     // Uint8Array, save as image/gif
//
// Every frame gets its own 256 colors (median cut), so colors that only show up later in
// the animation still look right. The GIF loops forever.

export function createGIF(width, height) {
    const out = new ByteWriter();
    out.text('GIF89a');
    out.word(width);
    out.word(height);
    out.byte(0x70); // no shared color table (each frame has its own), 8-bit color
    out.byte(0);    // background color
    out.byte(0);    // pixel aspect ratio
    // loop forever (the "NETSCAPE2.0" extension every browser understands)
    out.byte(0x21); out.byte(0xff); out.byte(11); out.text('NETSCAPE2.0');
    out.byte(3); out.byte(1); out.word(0); out.byte(0);

    return {
        addFrame(rgba, delay_ms) {
            const { palette, indices } = quantize(rgba);
            // timing: GIF counts in 1/100 s; leave the frame in place when the next one is drawn
            out.byte(0x21); out.byte(0xf9); out.byte(4);
            out.byte(1 << 2);
            out.word(Math.max(2, Math.round(delay_ms / 10)));
            out.byte(0); out.byte(0);
            // the image, with its own 256-color table
            out.byte(0x2c);
            out.word(0); out.word(0); out.word(width); out.word(height);
            out.byte(0x87);
            for (let i = 0; i < 256 * 3; i++) out.byte(palette[i] ?? 0);
            lzw(indices, out);
        },
        finish() {
            out.byte(0x3b);
            return out.bytes();
        },
    };
}

// Bytes that grow as they're written.
class ByteWriter {
    constructor() { this.data = new Uint8Array(1 << 20); this.length = 0; }
    byte(b) {
        if (this.length === this.data.length) {
            const bigger = new Uint8Array(this.data.length * 2);
            bigger.set(this.data);
            this.data = bigger;
        }
        this.data[this.length++] = b;
    }
    word(w) { this.byte(w & 0xff); this.byte((w >> 8) & 0xff); }
    text(s) { for (let i = 0; i < s.length; i++) this.byte(s.charCodeAt(i)); }
    bytes() { return this.data.slice(0, this.length); }
}

// Pick 256 colors for a frame by median cut: start with every color in one box and keep
// splitting the box with the widest spread of colors at its middle, until there are 256.
// Colors are first rounded to 5 bits per channel (32,768 possible), which keeps it fast.
function quantize(rgba) {
    const n = rgba.length / 4;
    const count = new Uint32Array(32768);
    const bins = new Uint16Array(n);
    for (let i = 0, p = 0; i < n; i++, p += 4) {
        const bin = ((rgba[p] >> 3) << 10) | ((rgba[p + 1] >> 3) << 5) | (rgba[p + 2] >> 3);
        bins[i] = bin;
        count[bin]++;
    }

    const channel = (bin, c) => (bin >> (10 - 5 * c)) & 31; // c: 0 red, 1 green, 2 blue
    const makeBox = colors => {
        const min = [31, 31, 31], max = [0, 0, 0];
        for (const bin of colors) {
            for (let c = 0; c < 3; c++) {
                const v = channel(bin, c);
                if (v < min[c]) min[c] = v;
                if (v > max[c]) max[c] = v;
            }
        }
        const spread = [max[0] - min[0], max[1] - min[1], max[2] - min[2]];
        const axis = spread.indexOf(Math.max(...spread));
        return { colors, axis, spread: spread[axis] };
    };

    const used = [];
    for (let bin = 0; bin < 32768; bin++) if (count[bin]) used.push(bin);
    const boxes = [makeBox(used)];

    while (boxes.length < 256) {
        let pick = -1;
        for (let k = 0; k < boxes.length; k++) {
            if (boxes[k].colors.length > 1 && (pick < 0 || boxes[k].spread > boxes[pick].spread)) pick = k;
        }
        if (pick < 0) break; // every box is down to one color
        const { colors, axis } = boxes[pick];
        colors.sort((a, b) => channel(a, axis) - channel(b, axis));
        // split where half the pixels are on each side
        let total = 0;
        for (const bin of colors) total += count[bin];
        let seen = 0, cut = 1;
        for (; cut < colors.length - 1; cut++) {
            seen += count[colors[cut - 1]];
            if (seen >= total / 2) break;
        }
        boxes.splice(pick, 1, makeBox(colors.slice(0, cut)), makeBox(colors.slice(cut)));
    }

    // each box becomes one palette color: the average of its pixels
    const palette = new Uint8Array(256 * 3);
    const index_of = new Uint8Array(32768);
    boxes.forEach((box, k) => {
        let r = 0, g = 0, b = 0, total = 0;
        for (const bin of box.colors) {
            const w = count[bin];
            r += channel(bin, 0) * w; g += channel(bin, 1) * w; b += channel(bin, 2) * w;
            total += w;
            index_of[bin] = k;
        }
        const to8 = v => Math.round((v / total) * 255 / 31);
        palette[k * 3] = to8(r);
        palette[k * 3 + 1] = to8(g);
        palette[k * 3 + 2] = to8(b);
    });

    const indices = new Uint8Array(n);
    for (let i = 0; i < n; i++) indices[i] = index_of[bins[i]];
    return { palette, indices };
}

// GIF's LZW compression for 8-bit color indices (the classic hashed version used by most
// GIF writers: codes grow from 9 to 12 bits, and the table restarts when it's full).
function lzw(indices, out) {
    const MIN_CODE_SIZE = 8, BITS = 12, MAX_CODES = 1 << BITS, HSIZE = 5003;
    const CLEAR = 1 << MIN_CODE_SIZE, END = CLEAR + 1;
    const htab = new Int32Array(HSIZE), codetab = new Int32Array(HSIZE);
    const block = new Uint8Array(255);
    let block_length = 0;
    let n_bits = MIN_CODE_SIZE + 1, max_code = (1 << n_bits) - 1;
    let next_code = CLEAR + 2, clear_pending = false;
    let bit_buffer = 0, bit_count = 0;

    out.byte(MIN_CODE_SIZE);

    const flushBlock = () => {
        if (block_length === 0) return;
        out.byte(block_length);
        for (let i = 0; i < block_length; i++) out.byte(block[i]);
        block_length = 0;
    };
    const putByte = b => { block[block_length++] = b; if (block_length === 255) flushBlock(); };
    const putCode = code => {
        bit_buffer |= code << bit_count;
        bit_count += n_bits;
        while (bit_count >= 8) { putByte(bit_buffer & 0xff); bit_buffer >>= 8; bit_count -= 8; }
        // the code size grows once the table outgrows it, and resets after a clear code
        if (next_code > max_code || clear_pending) {
            if (clear_pending) { n_bits = MIN_CODE_SIZE + 1; clear_pending = false; }
            else n_bits++;
            max_code = n_bits === BITS ? MAX_CODES : (1 << n_bits) - 1;
        }
        if (code === END) {
            while (bit_count > 0) { putByte(bit_buffer & 0xff); bit_buffer >>= 8; bit_count -= 8; }
            flushBlock();
        }
    };
    const resetTable = () => { htab.fill(-1); next_code = CLEAR + 2; };

    let hshift = 0;
    for (let f = HSIZE; f < 65536; f *= 2) hshift++;
    hshift = 8 - hshift;

    resetTable();
    putCode(CLEAR);
    let prefix = indices[0];
    outer: for (let p = 1; p < indices.length; p++) {
        const c = indices[p];
        const key = (c << BITS) + prefix;
        let i = (c << hshift) ^ prefix;
        if (htab[i] === key) { prefix = codetab[i]; continue; }
        if (htab[i] >= 0) {
            const step = i === 0 ? 1 : HSIZE - i;
            do {
                if ((i -= step) < 0) i += HSIZE;
                if (htab[i] === key) { prefix = codetab[i]; continue outer; }
            } while (htab[i] >= 0);
        }
        putCode(prefix);
        prefix = c;
        if (next_code < MAX_CODES) {
            codetab[i] = next_code++;
            htab[i] = key;
        } else {
            resetTable();
            clear_pending = true;
            putCode(CLEAR);
        }
    }
    putCode(prefix);
    putCode(END);
    out.byte(0); // end of the image data
}
