import { MercatorCoordinate } from 'maplibre-gl';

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

function escapeXml(text) {
    return String(text).replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
}

// Save a letter's path as an SVG (a starting point for turning letters into a font).
// `strokes` is what buildLetter()/drawLetter() return. Coordinates are projected the
// same way as the map (Web Mercator) and scaled to fit a `size` x `size` square.
// Each stroke is a <g>, each segment a <path> with its line color and station names.
export function downloadLetterSVG(strokes, filename, { size = 1000, margin = 100, stroke_width = 40 } = {}) {
    const all_points = strokes.flat().flatMap(seg =>
        seg.coordinates.map(([lng, lat]) => MercatorCoordinate.fromLngLat([lng, lat])));

    const min_x = Math.min(...all_points.map(p => p.x));
    const max_x = Math.max(...all_points.map(p => p.x));
    const min_y = Math.min(...all_points.map(p => p.y));
    const max_y = Math.max(...all_points.map(p => p.y));

    const scale = (size - 2 * margin) / Math.max(max_x - min_x, max_y - min_y);
    // center the letter in the square
    const offset_x = (size - (max_x - min_x) * scale) / 2;
    const offset_y = (size - (max_y - min_y) * scale) / 2;

    const project = ([lng, lat]) => {
        const p = MercatorCoordinate.fromLngLat([lng, lat]);
        return `${((p.x - min_x) * scale + offset_x).toFixed(2)} ${((p.y - min_y) * scale + offset_y).toFixed(2)}`;
    };

    const groups = strokes.map((stroke, s) => {
        const paths = stroke.map(seg =>
            `    <path d="M ${seg.coordinates.map(project).join(' L ')}" stroke="#${seg.color}" `
            + `data-line="${escapeXml(seg.line_id)}" data-from="${escapeXml(seg.from)}" data-to="${escapeXml(seg.to)}"/>`);
        return `  <g id="stroke-${s + 1}">\n${paths.join('\n')}\n  </g>`;
    });

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">\n`
        + `<g fill="none" stroke-width="${stroke_width}" stroke-linecap="round" stroke-linejoin="round">\n`
        + `${groups.join('\n')}\n</g>\n</svg>\n`;

    download(new Blob([svg], { type: 'image/svg+xml' }), filename);
}
