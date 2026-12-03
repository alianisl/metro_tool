import { MercatorCoordinate } from 'maplibre-gl';
import { createGIF } from './gif.js';

export function download(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Record a canvas while `play()` runs, then download the video.
// `play` is an async function (e.g. () => animateLetter(...)).
// `repaint` should force the map to redraw: the browser only captures a frame
// when the canvas is redrawn, so without it pauses get cut out of the video.
// Returns the filename it saved (.webm in Chrome/Firefox, .mp4 in Safari).
export async function recordCanvas(canvas, play, basename, { repaint, hold_ms = 1000, fps = 30 } = {}) {
    if (!window.MediaRecorder || !canvas.captureStream) {
        throw new Error('This browser cannot record the map. Try Chrome or Firefox.');
    }

    const mime_type = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm', 'video/mp4']
        .find(type => MediaRecorder.isTypeSupported(type));
    const filename = `${basename}.${mime_type.includes('mp4') ? 'mp4' : 'webm'}`;

    const stream = canvas.captureStream(fps);
    const recorder = new MediaRecorder(stream, { mimeType: mime_type, videoBitsPerSecond: 8_000_000 });
    const chunks = [];
    recorder.ondataavailable = event => { if (event.data.size > 0) chunks.push(event.data); };
    const stopped = new Promise(resolve => { recorder.onstop = resolve; });

    const keep_painting = repaint ? setInterval(repaint, 1000 / fps) : null;
    recorder.start();
    try {
        await play();
        await new Promise(resolve => setTimeout(resolve, hold_ms)); // hold on the finished letter
    } finally {
        recorder.stop();
        clearInterval(keep_painting);
        stream.getTracks().forEach(track => track.stop());
    }
    await stopped;

    download(new Blob(chunks, { type: mime_type }), filename);
    return filename;
}


// ---------------------------------------------------------------------------
// Save SVG: the letter's real track, drawn like on the map: the colored lines, a white
// dot with a thin black outline for every station (bigger where you can change lines), and the station names
// (dark with a white outline), placed so they don't sit on the lines or on each other.
// The background is left empty (transparent).
// ---------------------------------------------------------------------------

// Station names: Helvetica Light. The PostScript name comes first, the way Illustrator writes
// it, so InDesign and Illustrator find the font when the SVG is placed.
const LABEL_FONT = "Helvetica-Light, 'Helvetica Light', Helvetica, 'Hiragino Sans', Arial, sans-serif";
const LABEL_WEIGHT = 300;
const INK = '#222222'; // station names, with a white outline like the map's labels

// Record a canvas while `play()` runs and save it as an animated GIF (loops forever; the
// encoder is in gif.js). Frames are grabbed `fps` times a second, shrunk to at most
// `max_width` px wide, and added to the GIF as they come in. The last frame stays up for
// `hold_ms` before the GIF starts over. `repaint` makes the map redraw, so frames are current.
// `settle` waits until the map has drawn the end of the animation (the map draws a few frames
// behind), so the last frame shows the whole letter; without it, it waits half a second.
// Returns the filename it saved (`basename`.gif).
export async function recordGIF(canvas, play, basename, { repaint, settle, hold_ms = 1500, fps = 12, max_width = 800 } = {}) {
    const scale = Math.min(1, max_width / canvas.width);
    const width = Math.round(canvas.width * scale);
    const height = Math.round(canvas.height * scale);
    const frame = document.createElement('canvas');
    frame.width = width;
    frame.height = height;
    const context = frame.getContext('2d', { willReadFrequently: true });

    const gif = createGIF(width, height);
    const addFrame = (rgba, delay) => gif.addFrame(rgba, delay);

    // each frame is written once the next one is grabbed, so it gets its real time on screen
    let pending = null, pending_time = 0;
    const grab = () => {
        repaint?.();
        context.drawImage(canvas, 0, 0, width, height);
        const now = performance.now();
        if (pending) addFrame(pending, now - pending_time);
        pending = context.getImageData(0, 0, width, height).data;
        pending_time = now;
    };

    grab();
    const timer = setInterval(grab, 1000 / fps);
    try {
        await play();
        // keep grabbing until the map has caught up with the end of the animation
        await (settle ? settle() : new Promise(resolve => setTimeout(resolve, 500)));
    } finally {
        clearInterval(timer);
    }
    grab();
    addFrame(pending, hold_ms); // hold on the finished letter

    const filename = `${basename}.gif`;
    download(new Blob([gif.finish()], { type: 'image/gif' }), filename);
    return filename;
}

function escapeXml(text) {
    return String(text).replace(/[<>&"']/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' }[c]));
}

// how wide a station name will be, measured with the browser's own text renderer
let measure_context = null;
function textWidth(text, font_size) {
    try {
        measure_context ??= document.createElement('canvas').getContext('2d');
        measure_context.font = `${LABEL_WEIGHT} ${font_size}px ${LABEL_FONT}`;
        return measure_context.measureText(text).width;
    } catch {
        return text.length * font_size * 0.6; // rough guess if there's no canvas
    }
}

// --- small helpers for [x, y] points ---
const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const mul = (a, k) => [a[0] * k, a[1] * k];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
const len = a => Math.hypot(a[0], a[1]);
const edgeKey = (a, b) => (a < b ? `${a}\u0000${b}` : `${b}\u0000${a}`);

// 8 directions around a station circle (across, down, back, up and the diagonals)
const DIRECTIONS = [...Array(8)].map((_, k) => [Math.cos(k * Math.PI / 4), Math.sin(k * Math.PI / 4)]);

// scale + center a set of points into a size x size square
function makeFit(points, size, margin) {
    let min_x = Infinity, max_x = -Infinity, min_y = Infinity, max_y = -Infinity;
    for (const [x, y] of points) {
        min_x = Math.min(min_x, x); max_x = Math.max(max_x, x);
        min_y = Math.min(min_y, y); max_y = Math.max(max_y, y);
    }
    const scale = (size - 2 * margin) / (Math.max(max_x - min_x, max_y - min_y) || 1);
    const offset_x = (size - (max_x - min_x) * scale) / 2;
    const offset_y = (size - (max_y - min_y) * scale) / 2;
    return ([x, y]) => [(x - min_x) * scale + offset_x, (y - min_y) * scale + offset_y];
}

// The letter as a little network: stations, the track between them (and which lines
// use it), and the rides ("runs"): one per stretch of a stroke on one line.
function readLetter(strokes) {
    const where = new Map();   // station -> [lng, lat]
    const edges = new Map();   // edgeKey -> { a, b, lines: Map(line_id -> color) }
    const runs = [];           // { line_id, color, stations, segments }

    for (const stroke of strokes) {
        if (stroke.length === 0) continue;
        let run = null;
        for (const seg of stroke) {
            if (!where.has(seg.from)) where.set(seg.from, seg.coordinates[0]);
            if (!where.has(seg.to)) where.set(seg.to, seg.coordinates.at(-1));

            const key = edgeKey(seg.from, seg.to);
            if (!edges.has(key)) edges.set(key, { a: seg.from, b: seg.to, lines: new Map() });
            edges.get(key).lines.set(seg.line_id, seg.color);

            if (run && run.line_id === seg.line_id) {
                run.stations.push(seg.to);
                run.segments.push(seg);
            } else {
                run = { line_id: seg.line_id, color: seg.color, stations: [seg.from, seg.to], segments: [seg] };
                runs.push(run);
            }
        }
    }
    return { where, edges, runs };
}

// The real track, one drawn line per ride (same line over the same track only once).
function geographicPaths(letter, project) {
    const paths = [];
    const drawn = new Set();
    for (const run of letter.runs) {
        const keys = run.segments.map(seg => `${run.line_id}|${edgeKey(seg.from, seg.to)}`);
        if (keys.every(k => drawn.has(k))) continue;
        keys.forEach(k => drawn.add(k));

        const verts = [];
        run.segments.forEach((seg, i) => {
            const last = seg.coordinates.length - 1;
            seg.coordinates.forEach((c, j) => {
                if (i > 0 && j === 0) return; // same point as where the previous piece ended
                const name = j === 0 ? seg.from : j === last ? seg.to : null;
                const p = project(c);
                if (verts.length && len(sub(p, verts.at(-1).p)) < 0.01) {
                    if (name) verts.at(-1).name = name;
                    return;
                }
                verts.push({ p, name });
            });
        });
        if (verts.length >= 2) paths.push({ line_id: run.line_id, color: run.color, verts });
    }
    return paths;
}

const pathData = (verts, n) => 'M ' + verts.map(v => `${n(v.p[0])} ${n(v.p[1])}`).join(' L ');

// A name's outline is a box that can be turned: center c, reading direction u,
// half its width hw and half its height hh.
const across = u => [-u[1], u[0]];
const toBox = (o, p) => { const q = sub(p, o.c); return [dot(q, o.u), dot(q, across(o.u))]; };
const corners = o => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) =>
    add(o.c, add(mul(o.u, i * o.hw), mul(across(o.u), j * o.hh))));
const outerBox = o => {
    const pts = corners(o);
    return {
        left: Math.min(...pts.map(p => p[0])), right: Math.max(...pts.map(p => p[0])),
        top: Math.min(...pts.map(p => p[1])), bottom: Math.max(...pts.map(p => p[1])),
    };
};

// does the segment a-b come within `pad` of the box? (Liang-Barsky clipping in the box's own frame)
function segmentHitsBox(o, a, b, pad) {
    const [ax, ay] = toBox(o, a), [bx, by] = toBox(o, b);
    const hw = o.hw + pad, hh = o.hh + pad;
    let t0 = 0, t1 = 1;
    const dx = bx - ax, dy = by - ay;
    const clip = (p, q) => {
        if (p === 0) return q >= 0;
        const t = q / p;
        if (p < 0) { if (t > t1) return false; if (t > t0) t0 = t; }
        else { if (t < t0) return false; if (t < t1) t1 = t; }
        return true;
    };
    return clip(-dx, ax + hw) && clip(dx, hw - ax) && clip(-dy, ay + hh) && clip(dy, hh - ay);
}

// do two boxes come within `pad` of each other? (separating axis test)
function boxesOverlap(o1, o2, pad) {
    for (const axis of [o1.u, across(o1.u), o2.u, across(o2.u)]) {
        const reach = o => Math.abs(dot(o.u, axis)) * o.hw + Math.abs(dot(across(o.u), axis)) * o.hh;
        if (Math.abs(dot(sub(o2.c, o1.c), axis)) > reach(o1) + reach(o2) + pad) return false;
    }
    return true;
}

function circleHitsBox(o, center, r) {
    const [x, y] = toBox(o, center);
    const dx = Math.max(Math.abs(x) - o.hw, 0), dy = Math.max(Math.abs(y) - o.hh, 0);
    return Math.hypot(dx, dy) < r;
}

// Build the SVG text for a letter. `strokes` is what buildLetter()/drawLetter() return.
// options:
//   bearing    the letter's rotation on the map (`bearing` in letters.js), so the SVG is
//              turned the same way as on screen. Names stay upright.
//   stations   the `stations` map from main.js: stations served by 2+ lines get a bigger dot (like the map)
//   label      how to write a station's name (main.js passes displayName: English names,
//              no " #2" suffixes)
//   show_stations / show_names   false leaves out the station dots / the names
//   dot_stroke the black outline around each station dot (0 for none)
// The letter fits in a `size` x `size` square; if a name sticks out, the picture grows to fit it.
// Layers (groups in Illustrator / Figma): #lines, #stations, #station-names (with #station-names-outline).
export function letterSVG(strokes, options = {}) {
    const {
        bearing = 0,
        stations = null,
        show_stations = true,
        show_names = true,
        size = 1000,
        margin = 130,
        line_width: w = 18,
        font_size = 30,
        label = name => name,
        dot_stroke = 2,
    } = options;

    const letter = readLetter(strokes);

    // real positions: Web Mercator like the map, turned by the bearing the way MapLibre
    // turns the map (bearing = compass direction pointing up, so the map spins counter-clockwise)
    const angle = -bearing * Math.PI / 180;
    const cos = Math.cos(angle), sin = Math.sin(angle);
    const toPlane = ([lng, lat]) => {
        const p = MercatorCoordinate.fromLngLat([lng, lat]);
        return [p.x * cos - p.y * sin, p.x * sin + p.y * cos];
    };
    const project = (() => {
        const fit = makeFit(strokes.flat().flatMap(seg => seg.coordinates.map(toPlane)), size, margin);
        return c => fit(toPlane(c));
    })();

    const isInterchange = name => {
        const lines = stations?.get(name)?.lines;
        if (lines) return lines.size > 1;
        const count = new Set();
        for (const e of letter.edges.values()) if (e.a === name || e.b === name) e.lines.forEach((_, id) => count.add(id));
        return count.size > 1;
    };

    const pos = new Map([...letter.where].map(([name, c]) => [name, project(c)]));
    const paths = geographicPaths(letter, project);

    // --- stations: white dots (sized like the map: line 6 px, dots 6 px or 12 px across) ---
    const ascent = font_size * 0.75, descent = font_size * 0.22;
    const gap = w * 0.4;
    const obstacles = paths.map(({ verts }) => verts.map(v => v.p));
    const names = [...letter.where.keys()];
    const centroid = mul(names.reduce((sum, s) => add(sum, pos.get(s)), [0, 0]), 1 / names.length);

    // r includes half the outline, so names keep clear of the whole dot
    const circles = names.map(name => ({ name, c: pos.get(name), r: isInterchange(name) ? w : w / 2 }));
    const dot_reach = dot_stroke / 2;
    const circle_of = new Map(circles.map(c => [c.name, c]));

    const labels = [];
    const placed = [];
    const height_half = (ascent + descent) / 2;

    // a level name next to `point`, on the side `dir` points to
    const levelLabel = (point, dir, width) => {
        let anchor, y;
        if (Math.abs(dir[0]) < 0.38) {
            anchor = 'middle';
            y = dir[1] > 0 ? point[1] + ascent : point[1] - descent;
        } else {
            anchor = dir[0] > 0 ? 'start' : 'end';
            y = point[1] + (ascent - descent) / 2 + dir[1] * height_half;
        }
        const x = point[0];
        const left = anchor === 'middle' ? x - width / 2 : anchor === 'start' ? x : x - width;
        return { x, y, anchor, rotate: 0, box: { c: [left + width / 2, y - height_half + descent], u: [1, 0], hw: width / 2, hh: height_half } };
    };
    // a name stood on end, reading bottom to top (like the crowded names on the tube map),
    // going up from `point` if dir points up, down from it otherwise
    const upright = [0, -1];
    const turnedLabel = (point, dir, width) => {
        const up = dir[1] < 0;
        const origin = add(point, mul(across(upright), (ascent - descent) / 2));
        return {
            x: origin[0], y: origin[1], anchor: up ? 'start' : 'end', rotate: -90,
            box: { c: add(point, [0, up ? -width / 2 : width / 2]), u: upright, hw: width / 2, hh: height_half },
        };
    };

    const cost = (box, dir, from, self) => {
        let hits = 0;
        for (const line of obstacles) {
            for (let k = 0; k < line.length - 1; k++) {
                if (segmentHitsBox(box, line[k], line[k + 1], w / 2 + 2)) { hits++; break; }
            }
        }
        for (const c of circles) if (c.name !== self && circleHitsBox(box, c.c, c.r + dot_reach + 2)) hits++;
        let overlaps = 0; // names on top of each other are worse than a name touching a line
        for (const other of placed) if (boxesOverlap(box, other, 4)) overlaps++;
        const inward = dot(dir, sub(centroid, from)) > 0 ? 1.5 : 0; // names read better outside the letter
        return hits * 10 + overlaps * 15 + inward;
    };

    // bigger dots first (they're the most crowded), then the rest in order
    const order = [...names].sort((a, b) => (isInterchange(b) ? 1 : 0) - (isInterchange(a) ? 1 : 0));
    for (const name of order) {
        const shown = label(name);
        const width = textWidth(shown, font_size);
        const circle = circle_of.get(name);
        const choices = [];

        // below the dot first, like the map; then right, left, above and the diagonals
        [2, 0, 4, 6, 1, 3, 5, 7].forEach((k, i) => {
            const dir = DIRECTIONS[k];
            const point = add(circle.c, mul(dir, circle.r + dot_reach + gap));
            choices.push({ dir, from: circle.c, label: levelLabel(point, dir, width), extra: i * 0.01 });
            // a little further out, if right next to the dot is crowded
            choices.push({ dir, from: circle.c, label: levelLabel(add(point, mul(dir, w)), dir, width), extra: 0.8 + i * 0.01 });
            // stood on end, for stations close together along a line that runs across
            if (k === 2 || k === 6) choices.push({ dir, from: circle.c, label: turnedLabel(point, dir, width), extra: 2.5 + i * 0.01 });
        });
        for (const c of choices) c.score = cost(c.label.box, c.dir, c.from, name) + c.extra;
        const best = choices.reduce((a, b) => (b.score < a.score ? b : a));

        if (show_names) {
            labels.push({ name: shown, ...best.label });
            placed.push(best.label.box);
        }
    }

    // --- picture size: the square, grown if anything sticks out ---
    let left = 0, top = 0, right = size, bottom = size;
    const include = box => {
        left = Math.min(left, box.left); right = Math.max(right, box.right);
        top = Math.min(top, box.top); bottom = Math.max(bottom, box.bottom);
    };
    labels.forEach(l => { const b = outerBox(l.box); include({ left: b.left - 8, right: b.right + 8, top: b.top - 8, bottom: b.bottom + 8 }); });
    if (show_stations) circles.forEach(c => { const r = c.r + dot_reach + 8; include({ left: c.c[0] - r, right: c.c[0] + r, top: c.c[1] - r, bottom: c.c[1] + r }); });
    left = Math.floor(left); top = Math.floor(top);
    const width = Math.ceil(right) - left, height = Math.ceil(bottom) - top;

    const n = value => Number(value.toFixed(2)); // shorter numbers in the file
    const parts = [
        // no background rectangle: the SVG stays transparent
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${left} ${top} ${width} ${height}" width="${width}" height="${height}">`,
        `<g id="lines" fill="none" stroke-width="${n(w)}" stroke-linecap="round" stroke-linejoin="round">`,
        ...paths.map(({ verts, color, line_id }) => `  <path d="${pathData(verts, n)}" stroke="#${color}" `
            + `data-line="${escapeXml(line_id)}" data-from="${escapeXml(label(verts[0].name ?? ''))}" data-to="${escapeXml(label(verts.at(-1).name ?? ''))}"/>`),
        `</g>`,
    ];
    if (show_stations) {
        parts.push(
            `<g id="stations" fill="#FFFFFF"${dot_stroke ? ` stroke="#000000" stroke-width="${n(dot_stroke)}"` : ''}>`,
            ...circles.map(c => `  <circle cx="${n(c.c[0])}" cy="${n(c.c[1])}" r="${n(c.r)}" data-name="${escapeXml(label(c.name))}"/>`),
            `</g>`);
    }
    if (show_names) {
        const halo = font_size * 0.125; // the map: 1.5 px outline on 12 px names
        const text = l => `    <text x="${n(l.x)}" y="${n(l.y)}"${l.anchor === 'middle' ? '' : ` text-anchor="${l.anchor}"`}`
            + `${l.rotate ? ` transform="rotate(${n(l.rotate)} ${n(l.x)} ${n(l.y)})"` : ''}>${escapeXml(l.name)}</text>`;
        parts.push(
            `<g id="station-names" font-family="${LABEL_FONT}" font-weight="${LABEL_WEIGHT}" font-size="${font_size}" text-anchor="middle">`,
            // a white copy underneath gives each name the map's white outline (works in any app, unlike paint-order)
            `  <g id="station-names-outline" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="${n(halo * 2)}" stroke-linejoin="round">`,
            ...labels.map(text),
            `  </g>`,
            `  <g id="station-names-text" fill="${INK}">`,
            ...labels.map(text),
            `  </g>`,
            `</g>`);
    }
    parts.push('</svg>', '');
    return parts.join('\n');
}

export function downloadLetterSVG(strokes, filename, options = {}) {
    download(new Blob([letterSVG(strokes, options)], { type: 'image/svg+xml' }), filename);
}

// Save the whole city network as an SVG (for the brochure cover): every line in its own
// color and a white dot with a thin black outline for every station, bigger where lines meet
// (sized like the map: dots are 2x the line width across, 4x at stations with 2+ lines).
// No background, so it stays transparent.
// Projected like the map (Web Mercator) and turned by `bearing` (the map's rotation),
// then scaled so the network's longer side is `size` px, with `margin` around it.
//   lines:    [{ id, name, color, pieces: [[[lng, lat], ...], ...] }], drawn in order (last on top)
//   stations: [{ name, coordinates: [lng, lat], line_count }]
// Each line is one <path id="line-..."> so it can be hidden or recolored in Illustrator / InDesign.
export function downloadCitySVG(lines, stations, filename, { bearing = 0, size = 1000, margin = 40, line_width = 4, dot_stroke = 1 } = {}) {
    // MapLibre's bearing is the compass direction pointing up, so the map turns counter-clockwise
    const angle = -bearing * Math.PI / 180;
    const cos = Math.cos(angle), sin = Math.sin(angle);
    const toPlane = ([lng, lat]) => {
        const p = MercatorCoordinate.fromLngLat([lng, lat]);
        return [p.x * cos - p.y * sin, p.x * sin + p.y * cos];
    };

    let min_x = Infinity, max_x = -Infinity, min_y = Infinity, max_y = -Infinity;
    for (const line of lines) {
        for (const piece of line.pieces) {
            for (const coordinate of piece) {
                const [x, y] = toPlane(coordinate);
                min_x = Math.min(min_x, x); max_x = Math.max(max_x, x);
                min_y = Math.min(min_y, y); max_y = Math.max(max_y, y);
            }
        }
    }
    const scale = (size - 2 * margin) / (Math.max(max_x - min_x, max_y - min_y) || 1);
    const width = Math.ceil((max_x - min_x) * scale + 2 * margin);
    const height = Math.ceil((max_y - min_y) * scale + 2 * margin);
    const project = coordinate => {
        const [x, y] = toPlane(coordinate);
        return [((x - min_x) * scale + margin).toFixed(1), ((y - min_y) * scale + margin).toFixed(1)];
    };

    const paths = lines.map(line => {
        const d = line.pieces.map(piece => 'M ' + piece.map(c => project(c).join(' ')).join(' L ')).join(' ');
        return `  <path id="line-${escapeXml(line.id)}" d="${d}" stroke="#${line.color}" data-name="${escapeXml(line.name)}"/>`;
    });
    const dots = stations.map(s => {
        const [cx, cy] = project(s.coordinates);
        const r = s.line_count > 1 ? line_width * 2 : line_width;
        return `  <circle cx="${cx}" cy="${cy}" r="${r}" data-name="${escapeXml(s.name)}"/>`;
    });

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">\n`
        + `<g id="lines" fill="none" stroke-width="${line_width}" stroke-linecap="round" stroke-linejoin="round">\n${paths.join('\n')}\n</g>\n`
        + `<g id="stations" fill="#FFFFFF"${dot_stroke ? ` stroke="#000000" stroke-width="${dot_stroke}"` : ''}>\n${dots.join('\n')}\n</g>\n</svg>\n`;

    download(new Blob([svg], { type: 'image/svg+xml' }), filename);
}
