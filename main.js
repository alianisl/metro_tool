import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import './style.css';
import { LETTERS } from './letters.js';
import { recordCanvas, downloadLetterSVG } from './export.js';

// ---------------------------------------------------------------------------
// Cities. Switch with the buttons in the panel, or by adding ?city=paris
// (or boston / tokyo) to the address in the browser.
// ---------------------------------------------------------------------------

const CITIES = {
    boston: {
        name: 'Boston',
        // MBTA // onestop_id: 'o-drt-mbta'
        folder: 'boston_data',
        center: [-71.08, 42.35],
        zoom: 10,
        routes: [
            { id: 'Red', onestop_id: 'r-drt2-redline', color: '', stops: new Set()},
            { id: 'Orange', onestop_id: 'r-drt2-orangeline', color: '', stops: new Set()},
            { id: 'Blue', onestop_id: 'r-drt3p-blueline', color: '', stops: new Set()},
            { id: 'Mattapan', onestop_id: 'r-drt2q-mattapanline', color: '', stops: new Set()},
            { id: 'Green-B', onestop_id: 'r-drt2-b', color: '', stops: new Set()},
            { id: 'Green-C', onestop_id: 'r-drt2-c', color: '', stops: new Set()},
            { id: 'Green-D', onestop_id: 'r-drt2-d', color: '', stops: new Set()},
            { id: 'Green-E', onestop_id: 'r-drt2-e', color: '', stops: new Set()},
        ]
    },
    paris: {
        name: 'Paris',
        // RATP // onestop_id: 'o-u09-ratp'
        folder: 'paris_data',
        center: [2.236962, 48.891964],
        zoom: 10,
        routes: [
            { id: '1', onestop_id: 'r-u09t-1', color: '', stops: new Set()},
            { id: '2', onestop_id: 'r-u09w-2', color: '', stops: new Set()},
            { id: '3', onestop_id: 'r-u09w-3', color: '', stops: new Set()},
            { id: '4', onestop_id: 'r-u09tv-4', color: '', stops: new Set()},
            { id: '5', onestop_id: 'r-u09wn-5', color: '', stops: new Set()},
            { id: '6', onestop_id: 'r-u09tv-6', color: '', stops: new Set()},
            { id: '7', onestop_id: 'r-u09t-7', color: '', stops: new Set()},
            { id: '8', onestop_id: 'r-u09t-8', color: '', stops: new Set()},
            { id: '9', onestop_id: 'r-u09t-9', color: '', stops: new Set()},
            { id: '10', onestop_id: 'r-u09t-10', color: '', stops: new Set()},
            { id: '11', onestop_id: 'r-u09w-11', color: '', stops: new Set()},
            { id: '12', onestop_id: 'r-u09t-12', color: '', stops: new Set()},
            { id: '13', onestop_id: 'r-u09w-13', color: '', stops: new Set()},
            { id: '14', onestop_id: 'r-u09t-14', color: '', stops: new Set()},
            { id: '3B', onestop_id: 'r-u09wn8-3b', color: '', stops: new Set()},
            { id: '7B', onestop_id: 'r-u09wn-7b', color: '', stops: new Set()},
        ]
    },
    tokyo: {
        name: 'Tokyo',
        // Toei // onestop_id: 'o-xn77-東京都交通局'
        // Tokyo Metro // onestop_id: 'o-xn77-東京メトロ'
        folder: 'tokyo_data',
        center: [139.739993, 35.638715],
        zoom: 10,
        routes: [
            { id: 'toei_1', onestop_id: 'r-xn76-浅草線', color: '', stops: new Set()},
            { id: 'toei_2', onestop_id: 'r-xn77-三田線', color: '', stops: new Set()},
            { id: 'toei_3', onestop_id: 'r-xn77-新宿線', color: '', stops: new Set()},
            { id: 'toei_4', onestop_id: 'r-xn77-大江戸線', color: '', stops: new Set()},
            { id: 'tokyometro_1', onestop_id: 'r-xn77h-銀座線', color: '', stops: new Set()},
            { id: 'tokyometro_2', onestop_id: 'r-xn77-丸ノ内線', color: '', stops: new Set()},
            { id: 'tokyometro_3', onestop_id: 'r-xn77-日比谷線', color: '', stops: new Set()},
            { id: 'tokyometro_4', onestop_id: 'r-xn77-東西線', color: '', stops: new Set()},
            { id: 'tokyometro_5', onestop_id: 'r-xn77-千代田線', color: '', stops: new Set()},
            { id: 'tokyometro_6', onestop_id: 'r-xn77-有楽町線', color: '', stops: new Set()},
            { id: 'tokyometro_7', onestop_id: 'r-xn77-半蔵門線', color: '', stops: new Set()},
            { id: 'tokyometro_8', onestop_id: 'r-xn77-南北線', color: '', stops: new Set()},
            { id: 'tokyometro_9', onestop_id: 'r-xn77-副都心線', color: '', stops: new Set()},
        ]
    },
};

const requested_city = new URLSearchParams(window.location.search).get('city');
const city_key = requested_city in CITIES ? requested_city : 'boston';
const city = CITIES[city_key];

const map = new maplibregl.Map({
    container: 'map',
    style: 'https://tiles.openfreemap.org/styles/dark', //TODO change style
    center: city.center,
    zoom: city.zoom,
    // keeps the last frame readable so the map canvas can be recorded/exported
    canvasContextAttributes: { preserveDrawingBuffer: true }
    }
);

map.addControl(new maplibregl.NavigationControl());

// ---------------------------------------------------------------------------
// Network data (filled in by initializeMap, used by the letter functions)
// ---------------------------------------------------------------------------

const routes = city.routes;

const route_segments = new Map(); // {from, {to, [{line_id, coordinates},...]}}
// ^ segments include coordinates for stations at start and end

const stations = new Map(); // {station name, {name, coordinates, lines: Set of line ids}}

// load JSON data
async function loadRoute(folder, filename) {
    const response = await fetch(`/${folder}/${filename}`);
    if (!response.ok) {
        throw new Error(`Could not load ${filename}`);
    }

    return await response.json();
}

// draw route
// options.width / options.before_id are optional (letters are drawn thicker and under the station dots)
function drawRoute(route_coordinates, route_name, route_color, options = {}) {
    const { width = 3, before_id } = options;

    map.addSource(`${route_name}`, {
        type: 'geojson',
        data: {
            type: 'Feature',
            geometry: {
                type: 'MultiLineString',
                coordinates: route_coordinates
            },
            properties: {
                name: `${city.name} ${route_name}`
            }
        }
    });

    map.addLayer({
        id: `${route_name}_layer`,
        type: 'line',
        source: `${route_name}`,
        layout: {
            'line-join': 'round',
            'line-cap': 'round'
        },
        paint: {
            'line-color': `#${route_color}`,
            'line-width': width,
            'line-opacity': 1
        }
    }, before_id);
}

// TODO alter code
function drawStations(stations) {
    map.addSource('stations', {
        type: 'geojson',
        data: {
            type: 'FeatureCollection',
            features: [...stations.values()].map(s => ({
                type: 'Feature',
                geometry: { type: 'Point', coordinates: s.coordinates },
                properties: { name: s.name, line_count: s.lines.size }
            }))
        }
    });

    map.addLayer({
        id: 'stations_layer',
        type: 'circle',
        source: 'stations',
        paint: {
            'circle-radius': ['case', ['>', ['get', 'line_count'], 1], 5, 2],
            'circle-color': '#FFFFFF00',
            'circle-stroke-color': '#FFFFFF',
            'circle-stroke-width': 1,
        }
    });

    // labels
    map.addLayer({
        id: 'stations_labels',
        type: 'symbol',
        source: 'stations',
        minzoom: 12,
        layout: {
            'text-field': ['get', 'name'],
            'text-font': ['Noto Sans Regular'],
            'text-size': 12,
            'text-offset': [0, 1.2],
            'text-anchor': 'top'
        },
        paint: {
            'text-color': '#222222',
            'text-halo-color': '#ffffff',
            'text-halo-width': 1.5
        }
    });
}

function segmentPattern(pattern_data, route_id) {
    const coord = pattern_data.shapes[0].geometry.coordinates;
    const stops = pattern_data.stops;

    // index for each stop, always search ahead
    let from_ix = 0;
    const ix = stops.map(stop => {
        let best_ix = from_ix, best_dist = Infinity;
        const [x, y] = stop.geometry.coordinates;

        // find closest match from all coordinate options (going forward)
        for (let i = from_ix; i < coord.length; i++) {
            const d = ((coord[i][0] - x)**2) + ((coord[i][1] - y)**2);

            if (d < best_dist) {
                best_dist = d;
                best_ix = i;
            }
        }

        return (from_ix = best_ix);
    });

    // one segment for each consecutive pair of stops
    return ix.slice(1).map((end, i) => ({
        from: stops[i].stop_name,
        to: stops[i + 1].stop_name,
        line: route_id,
        coordinates: coord.slice(ix[i], end + 1)
    }));
}


async function initializeMap() {
    const all_routes = await loadRoute(city.folder, 'routes.json');

    // save hex color per line/route
    for (const route of routes)  {
        const found_route = all_routes.routes.find(
            a_route => a_route.onestop_id === route.onestop_id
        );

        route.color = found_route ? found_route.route_color : 'FFFFFF';
    }

    // draw all routes
    for (const route of routes)  {
        const lowercase_id = route.id.toLowerCase();

        // a line whose data file isn't there yet is skipped instead of stopping the whole map
        let route_data;
        try {
            route_data = await loadRoute(city.folder, `${lowercase_id}.json`);
        } catch (err) {
            console.warn(`Skipping ${route.id}: no data in public/${city.folder}/${lowercase_id}.json yet`);
            continue;
        }

        // segment route coordinates by "stop"/station
        for (const patt of route_data.routes[0].patterns) {
            const segments = segmentPattern(patt, route.id)

            for (const seg of segments) {
                // outer key 'from'
                if (!route_segments.has(seg.from)) {
                    route_segments.set(seg.from, new Map());
                }
                const to_neighbors = route_segments.get(seg.from);

                // inner key 'to'
                if (!to_neighbors.has(seg.to)) {
                    to_neighbors.set(seg.to, []);
                }
                const entries = to_neighbors.get(seg.to);

                // only add each pattern segment once
                if (!entries.some(ent => ent.line_id === route.id)) {
                    entries.push({ line_id: route.id, coordinates: seg.coordinates });
                }
            }

            for (const stop of patt.stops) {
                route.stops.add(stop);

                // TODO alter code
                if (!stations.has(stop.stop_name)) {
                    stations.set(stop.stop_name, {
                        name: stop.stop_name,
                        coordinates: stop.geometry.coordinates,
                        lines: new Set()
                    });
                }

                stations.get(stop.stop_name).lines.add(route.id);
            }
        }

        // combine all geometries from patterns
        const route_geometries = []
        for (const pattern of route_data.routes[0].patterns) {
            route_geometries.push(pattern.shapes[0].geometry);
        }

        drawRoute(route_geometries.map(g => g.coordinates), `${lowercase_id}`, route.color);
    }

    drawStations(stations);
}

// ---------------------------------------------------------------------------
// Letters: station list -> segments -> drawn on the map
// ---------------------------------------------------------------------------

const LETTER_LINE_WIDTH = 6;
const MUTED_LINE_COLOR = '555555'; // network color while a letter is shown
const FIT_PADDING = { top: 60, bottom: 60, left: 280, right: 60 }; // left leaves room for the panel

let letter_layer_ids = []; // source ids of the letter currently on the map
let animation_run = 0;     // bumped to cancel an animation that's still running

// hex color (no '#') of a line, from the routes const
function lineColor(line_id) {
    const route = routes.find(r => r.id === line_id);
    return route ? route.color : 'FFFFFF';
}

function checkStation(name) {
    if (stations.has(name)) return;

    const guess = [...stations.keys()].find(s => s.toLowerCase() === name.toLowerCase()
        || s.toLowerCase().startsWith(name.toLowerCase().split(' ')[0]));
    throw new Error(`Unknown station "${name}".` + (guess ? ` Did you mean "${guess}"?` : ''));
}

// stations from `from` to `to` riding only `line_id` (breadth-first search),
// or null if that line doesn't connect them
function findPathOnLine(from, to, line_id) {
    const previous = new Map([[from, null]]);
    const queue = [from];

    while (queue.length > 0) {
        const here = queue.shift();
        if (here === to) break;

        for (const [next, entries] of route_segments.get(here) ?? []) {
            if (!previous.has(next) && entries.some(ent => ent.line_id === line_id)) {
                previous.set(next, here);
                queue.push(next);
            }
        }
    }

    if (!previous.has(to)) return null;

    const path = [to];
    while (previous.get(path[0]) !== null) {
        path.unshift(previous.get(path[0]));
    }
    return path;
}

// used when two stations in a letter aren't next to each other:
// fill in the stations in between, staying on one line (current line first)
function fillInStations(from, to, current_line) {
    const lines_to_try = [current_line, ...stations.get(from).lines].filter(Boolean);

    for (const line_id of new Set(lines_to_try)) {
        const path = findPathOnLine(from, to, line_id);
        if (path) {
            console.info(`[letters] filled in ${from} -> ${to} on ${line_id}: ${path.join(' -> ')}`);
            return { path, line_id };
        }
    }

    const neighbors = [...(route_segments.get(from)?.keys() ?? [])].join(', ');
    throw new Error(`No single line connects "${from}" to "${to}". `
        + `From ${from} you can ride to: ${neighbors}.`);
}

// one stroke = list of station names -> list of segments
// segment: {from, to, line_id, coordinates, color}
function buildStroke(station_list) {
    const segments = [];
    let current_line = null; // prefer staying on the same train

    for (let i = 0; i < station_list.length - 1; i++) {
        const from = station_list[i];
        const to = station_list[i + 1];
        checkStation(from);
        checkStation(to);
        if (from === to) continue;

        // outer key: from, inner key: to
        let path = [from, to];
        if (!route_segments.get(from).has(to)) {
            const filled = fillInStations(from, to, current_line);
            path = filled.path;
            current_line = filled.line_id;
        }

        for (let k = 0; k < path.length - 1; k++) {
            const entries = route_segments.get(path[k]).get(path[k + 1]);
            const entry = entries.find(ent => ent.line_id === current_line) ?? entries[0];
            current_line = entry.line_id;

            segments.push({
                from: path[k],
                to: path[k + 1],
                line_id: entry.line_id,
                coordinates: entry.coordinates,
                color: lineColor(entry.line_id)
            });
        }
    }

    return segments;
}

// letter = list of strokes (or one stroke written as a plain list of stations)
// returns a list of strokes, each a list of segments
function buildLetter(letter) {
    const strokes = typeof letter[0] === 'string' ? [letter] : letter;

    return strokes.map((stroke, s) => {
        if (stroke.length < 2) {
            throw new Error(`Stroke ${s + 1} needs at least 2 stations.`);
        }
        return buildStroke(stroke);
    });
}

function setNetworkMuted(muted) {
    for (const route of routes) {
        const layer_id = `${route.id.toLowerCase()}_layer`;
        if (!map.getLayer(layer_id)) continue; // line skipped (no data file)
        map.setPaintProperty(layer_id, 'line-color', `#${muted ? MUTED_LINE_COLOR : route.color}`);
    }
}

function clearLetter() {
    animation_run++; // stops an animation that's still running

    for (const id of letter_layer_ids) {
        if (map.getLayer(`${id}_layer`)) map.removeLayer(`${id}_layer`);
        if (map.getSource(id)) map.removeSource(id);
    }
    letter_layer_ids = [];
}

function letterBounds(strokes) {
    const bounds = new maplibregl.LngLatBounds();
    for (const seg of strokes.flat()) {
        for (const [lng, lat] of seg.coordinates) bounds.extend([lng, lat]);
    }
    return bounds;
}

// Draw a letter from its list of stations.
//   drawLetter(['Alewife', 'Davis', 'Porter'])
//   drawLetter([['Oak Grove', 'Wellington'], ['Central', 'Kendall/MIT']])   // 2 strokes
// options.fit: zoom the map to the letter (default true)
// options.hidden: add the layers with no geometry yet (animateLetter fills them in)
// returns the strokes (lists of segments) so other functions can reuse them
function drawLetter(letter, options = {}) {
    const { name = 'letter', hidden = false, fit = true } = options;

    const strokes = buildLetter(letter); // throws before anything is drawn if the letter is invalid
    clearLetter();

    const safe_name = String(name).replace(/[^A-Za-z0-9_-]/g, '_');
    strokes.forEach((stroke, s) => {
        stroke.forEach((seg, i) => {
            seg.source_id = `letter_${safe_name}_${s}_${i}`;
            drawRoute(hidden ? [] : [seg.coordinates], seg.source_id, seg.color,
                { width: LETTER_LINE_WIDTH, before_id: 'stations_layer' });
            letter_layer_ids.push(seg.source_id);
        });
    });

    if (fit) map.fitBounds(letterBounds(strokes), { padding: FIT_PADDING, duration: 600 });

    return strokes;
}

// ---------------------------------------------------------------------------
// Animation
// ---------------------------------------------------------------------------

// Timing settings. Every value can be overridden per call:
//   animateLetter(letter, { km_per_second: 6, station_pause: 0 })
//
// The two function hooks are where real data can plug in later, e.g.
//   segment_duration: seg => scheduled travel time between seg.from and seg.to
//   station_pause:    name => average wait time / delay at that station
const DEFAULT_TIMING = {
    km_per_second: 3,          // how fast the line is drawn along the track
    station_pause: 150,        // ms pause at each station mid-stroke: number, or (station_name, segment) => ms
    stroke_pause: 400,         // ms pause between strokes ("getting off the train")
    segment_duration: null,    // optional (segment) => ms, overrides km_per_second
    easing: t => t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2   // speeds up, then slows into each station
};

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

function distanceKm([lng1, lat1], [lng2, lat2]) {
    const to_rad = Math.PI / 180;
    const dx = (lng2 - lng1) * to_rad * Math.cos((lat1 + lat2) / 2 * to_rad);
    const dy = (lat2 - lat1) * to_rad;
    return 6371 * Math.hypot(dx, dy);
}

// running total of distance at each coordinate: [0, d1, d1+d2, ...]
function cumulativeKm(coordinates) {
    const totals = [0];
    for (let i = 1; i < coordinates.length; i++) {
        totals.push(totals[i - 1] + distanceKm(coordinates[i - 1], coordinates[i]));
    }
    return totals;
}

// the part of a line from its start up to `km` along it
function sliceLine(coordinates, totals, km) {
    if (km >= totals.at(-1)) return coordinates;

    let i = 1;
    while (totals[i] < km) i++;
    const t = (km - totals[i - 1]) / ((totals[i] - totals[i - 1]) || 1);
    const [x1, y1] = coordinates[i - 1];
    const [x2, y2] = coordinates[i];

    return [...coordinates.slice(0, i), [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t]];
}

function setSegmentCoordinates(source_id, coordinates) {
    map.getSource(source_id)?.setData({
        type: 'Feature',
        geometry: { type: 'MultiLineString', coordinates: [coordinates] },
        properties: {}
    });
}

// grow one segment from its first station to its last; resolves false if cancelled
function animateSegment(seg, duration, easing, run) {
    const totals = cumulativeKm(seg.coordinates);
    const length = totals.at(-1);
    const start = performance.now();

    return new Promise(resolve => {
        function frame(now) {
            if (run !== animation_run) return resolve(false);

            const t = duration > 0 ? Math.min((now - start) / duration, 1) : 1;
            setSegmentCoordinates(seg.source_id, sliceLine(seg.coordinates, totals, easing(t) * length));

            if (t < 1) requestAnimationFrame(frame);
            else resolve(true);
        }
        requestAnimationFrame(frame);
    });
}

// Draw a letter stroke by stroke, segment by segment.
// Resolves true when finished, false if another letter was drawn/cleared meanwhile.
async function animateLetter(letter, options = {}) {
    const timing = { ...DEFAULT_TIMING, ...options };
    const fit = options.fit !== false;
    const strokes = drawLetter(letter, { ...options, hidden: true, fit });
    const run = animation_run;

    if (fit) {
        await sleep(650); // let the zoom to the letter finish first
        if (run !== animation_run) return false;
    }

    for (let s = 0; s < strokes.length; s++) {
        const stroke = strokes[s];

        for (let i = 0; i < stroke.length; i++) {
            const seg = stroke[i];
            const duration = timing.segment_duration
                ? timing.segment_duration(seg)
                : cumulativeKm(seg.coordinates).at(-1) / timing.km_per_second * 1000;

            if (!await animateSegment(seg, duration, timing.easing, run)) return false;

            // pause at the station we just reached (not at the end of the stroke)
            if (i < stroke.length - 1) {
                const pause = typeof timing.station_pause === 'function'
                    ? timing.station_pause(seg.to, seg)
                    : timing.station_pause;
                await sleep(pause);
                if (run !== animation_run) return false;
            }
        }

        if (s < strokes.length - 1) {
            await sleep(timing.stroke_pause);
            if (run !== animation_run) return false;
        }
    }

    return true;
}

// ---------------------------------------------------------------------------
// Letter picker panel (index.html #panel)
// ---------------------------------------------------------------------------

const letters = LETTERS[city_key] ?? {};
let current_letter = null;

function setStatus(text, is_error = false) {
    const status = document.getElementById('status');
    status.textContent = text;
    status.classList.toggle('error', is_error);
}

function updateNetworkColor() {
    const show_color = document.getElementById('color-network').checked;
    setNetworkMuted(current_letter !== null && !show_color);
}

async function showLetter(key) {
    document.querySelectorAll('#letter-buttons button').forEach(b => {
        b.classList.toggle('active', b.dataset.letter === key);
    });
    current_letter = key;

    if (key === null) {
        clearLetter();
        updateNetworkColor();
        setStatus('');
        return;
    }

    try {
        updateNetworkColor();
        setStatus(`Drawing ${key}...`);
        const finished = await animateLetter(letters[key], { name: key });
        if (finished) setStatus(`${key}: done`);
    } catch (err) {
        console.error(err);
        setStatus(err.message, true);
    }
}

function buildPanel() {
    // city switcher: reloads the page with ?city=...
    const city_container = document.getElementById('city-buttons');
    for (const [key, info] of Object.entries(CITIES)) {
        const button = document.createElement('button');
        button.textContent = info.name;
        button.classList.toggle('active', key === city_key);
        button.addEventListener('click', () => {
            if (key !== city_key) window.location.search = `?city=${key}`;
        });
        city_container.appendChild(button);
    }

    if (Object.keys(letters).length === 0) {
        setStatus(`No ${city.name} letters yet. Add them in src/letters.js.`);
    }

    const container = document.getElementById('letter-buttons');

    for (const key of Object.keys(letters)) {
        const button = document.createElement('button');
        button.textContent = key;
        button.dataset.letter = key;
        // clicking the letter that's showing turns it off (toggle)
        button.addEventListener('click', () => showLetter(current_letter === key ? null : key));
        container.appendChild(button);
    }

    document.getElementById('color-network').addEventListener('change', updateNetworkColor);

    document.getElementById('replay').addEventListener('click', () => {
        if (current_letter !== null) showLetter(current_letter);
    });

    document.getElementById('record').addEventListener('click', async () => {
        if (current_letter === null) return setStatus('Pick a letter first.', true);
        const key = current_letter;
        setStatus(`Recording ${key}... keep this tab visible`);
        try {
            // frame the letter before recording starts, so the video opens on it
            clearLetter();
            map.fitBounds(letterBounds(buildLetter(letters[key])), { padding: FIT_PADDING, duration: 0 });
            await Promise.race([new Promise(resolve => map.once('idle', resolve)), sleep(3000)]);

            const filename = await recordCanvas(
                map.getCanvas(),
                () => animateLetter(letters[key], { name: key, fit: false }),
                `letter_${key}`,
                { repaint: () => map.triggerRepaint() }
            );
            setStatus(`Saved ${filename}`);
        } catch (err) {
            console.error(err);
            setStatus(err.message, true);
        }
    });

    document.getElementById('save-svg').addEventListener('click', () => {
        if (current_letter === null) return setStatus('Pick a letter first.', true);
        downloadLetterSVG(buildLetter(letters[current_letter]), `letter_${current_letter}.svg`);
        setStatus(`Saved letter_${current_letter}.svg`);
    });
}


map.on('load', async () => {
    await initializeMap();
    buildPanel();

    // handy for designing letters from the browser console, e.g.
    //   metro.drawLetter(['Alewife', 'Davis', 'Porter'])
    //   metro.animateLetter([['Oak Grove', 'Wellington'], ['Central', 'Park Street']], { km_per_second: 1 })
    //   metro.route_segments.get('Park Street')   // where can you ride from here?
    window.metro = { drawLetter, animateLetter, clearLetter, buildLetter, route_segments, stations, routes };
});
