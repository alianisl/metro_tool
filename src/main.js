import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import './style.css';
import { LETTERS } from './letters.js';
import { recordCanvas, downloadLetterSVG } from './export.js';
import { patternTravelTimes, formatTravelTime } from './travel_time_helper.js';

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
            { id: 'Red', onestop_id: 'r-drt2-redline', color: '', stops: new Set(), 
                name: '', abbreviation: 'RL'},
            { id: 'Mattapan', onestop_id: 'r-drt2q-mattapanline', color: '', stops: new Set(), 
                name: '', abbreviation: 'M'},
            { id: 'Orange', onestop_id: 'r-drt2-orangeline', color: '', stops: new Set(),
                name: '', abbreviation: 'OL'},
            { id: 'Blue', onestop_id: 'r-drt3p-blueline', color: '', stops: new Set(),
                name: '', abbreviation: 'BL'},
            { id: 'Green-B', onestop_id: 'r-drt2-b', color: '', stops: new Set(),
                name: '', abbreviation: 'GL-B'},
            { id: 'Green-C', onestop_id: 'r-drt2-c', color: '', stops: new Set(),
                name: '', abbreviation: 'GL-C'},
            { id: 'Green-D', onestop_id: 'r-drt2-d', color: '', stops: new Set(),
                name: '', abbreviation: 'GL-D'},
            { id: 'Green-E', onestop_id: 'r-drt2-e', color: '', stops: new Set(),
                name: '', abbreviation: 'GL-E'},
        ]
    },
    paris: {
        name: 'Paris',
        // RATP // onestop_id: 'o-u09-ratp'
        folder: 'paris_data',
        center: [2.3482429871100323, 48.85693592038867],
        zoom: 10,
        routes: [
            { id: '1', onestop_id: 'r-u09t-1', color: '', stops: new Set(),
                name: '', abbreviation: '1'},
            { id: '2', onestop_id: 'r-u09w-2', color: '', stops: new Set(),
                name: '', abbreviation: '2'},
            { id: '3', onestop_id: 'r-u09w-3', color: '', stops: new Set(),
                name: '', abbreviation: '3'},
            { id: '4', onestop_id: 'r-u09tv-4', color: '', stops: new Set(),
                name: '', abbreviation: '4'},
            { id: '5', onestop_id: 'r-u09wn-5', color: '', stops: new Set(),
                name: '', abbreviation: '5'},
            { id: '6', onestop_id: 'r-u09tv-6', color: '', stops: new Set(),
                name: '', abbreviation: '6'},
            { id: '7', onestop_id: 'r-u09t-7', color: '', stops: new Set(),
                name: '', abbreviation: '7'},
            { id: '7B', onestop_id: 'r-u09wn-7b', color: '', stops: new Set(),
                name: '', abbreviation: '7-bis'},
            { id: '8', onestop_id: 'r-u09t-8', color: '', stops: new Set(),
                name: '', abbreviation: '8'},
            { id: '9', onestop_id: 'r-u09t-9', color: '', stops: new Set(),
                name: '', abbreviation: '9'},
            { id: '10', onestop_id: 'r-u09t-10', color: '', stops: new Set(),
                name: '', abbreviation: '10'},
            { id: '11', onestop_id: 'r-u09w-11', color: '', stops: new Set(),
                name: '', abbreviation: '11'},
            { id: '12', onestop_id: 'r-u09t-12', color: '', stops: new Set(),
                name: '', abbreviation: '12'},
            { id: '13', onestop_id: 'r-u09w-13', color: '', stops: new Set(),
                name: '', abbreviation: '13'},
            { id: '14', onestop_id: 'r-u09t-14', color: '', stops: new Set(),
                name: '', abbreviation: '14'},
            { id: '3B', onestop_id: 'r-u09wn8-3b', color: '', stops: new Set(),
                name: '', abbreviation: '3-bis'},
        ]
    },
    tokyo: {
        name: 'Tokyo',
        // Toei // onestop_id: 'o-xn77-東京都交通局'
        // Tokyo Metro // onestop_id: 'o-xn77-東京メトロ'
        folder: 'tokyo_data',
        center: [139.75767, 35.69044],
        zoom: 10,
        routes: [
            { id: 'toei_1', onestop_id: 'r-xn76-浅草線', color: '', stops: new Set(),
                name: 'Asakusa Line', abbreviation: 'A'},
            { id: 'toei_2', onestop_id: 'r-xn77-三田線', color: '', stops: new Set(),
                name: 'Mita Line', abbreviation: 'I'},
            { id: 'toei_3', onestop_id: 'r-xn77-新宿線', color: '', stops: new Set(),
                name: 'Shinjuku Line', abbreviation: 'S'},
            { id: 'toei_4', onestop_id: 'r-xn77-大江戸線', color: '', stops: new Set(),
                name: 'Oedo Line', abbreviation: 'E'},
            { id: 'tokyometro_1', onestop_id: 'r-xn77h-銀座線', color: '', stops: new Set(),
                name: 'Ginza Line', abbreviation: 'G'},
            { id: 'tokyometro_2', onestop_id: 'r-xn77-丸ノ内線', color: '', stops: new Set(),
                name: 'Marunouchi Line', abbreviation: 'M'},
            { id: 'tokyometro_3', onestop_id: 'r-xn77-日比谷線', color: '', stops: new Set(),
                name: 'Hibiya Line', abbreviation: 'H'},
            { id: 'tokyometro_4', onestop_id: 'r-xn77-東西線', color: '', stops: new Set(),
                name: 'Tozai Line', abbreviation: 'T'},
            { id: 'tokyometro_5', onestop_id: 'r-xn77-千代田線', color: '', stops: new Set(),
                name: 'Chiyoda Line', abbreviation: 'C'},
            { id: 'tokyometro_6', onestop_id: 'r-xn77-有楽町線', color: '', stops: new Set(),
                name: 'Yurakucho Line', abbreviation: 'Y'},
            { id: 'tokyometro_7', onestop_id: 'r-xn77-半蔵門線', color: '', stops: new Set(),
                name: 'Hanzomon Line', abbreviation: 'Z'},
            { id: 'tokyometro_8', onestop_id: 'r-xn77-南北線', color: '', stops: new Set(),
                name: 'Namboku Line', abbreviation: 'N'},
            { id: 'tokyometro_9', onestop_id: 'r-xn77-副都心線', color: '', stops: new Set(),
                name: 'Fukutoshin Line', abbreviation: 'F'},
        ]
    },
    nyc: {
        name: 'NYC',
        // MTA // operator_onestop_id: 'o-dr5r-nyct'
        folder: 'nyc_data',
        center: [-73.97, 40.73],
        zoom: 10,
        routes: [
            { id: 'A', onestop_id: 'r-dr5r-a', color: '', stops: new Set(),
                name: '', abbreviation: 'A'},
            { id: 'C', onestop_id: 'r-dr5r-c', color: '', stops: new Set(),
                name: '', abbreviation: 'C'},
            { id: 'E', onestop_id: 'r-dr5r-e', color: '', stops: new Set(),
                name: '', abbreviation: 'E'},
            { id: 'B', onestop_id: 'r-dr5r-b', color: '', stops: new Set(),
                name: '', abbreviation: 'B'},
            { id: 'D', onestop_id: 'r-dr5r-d', color: '', stops: new Set(),
                name: '', abbreviation: 'D'},
            { id: 'F', onestop_id: 'r-dr5r-f', color: '', stops: new Set(),
                name: '', abbreviation: 'F'},
            { id: 'FX', onestop_id: 'r-dr5r-fx', color: '', stops: new Set(),
                name: '', abbreviation: 'FX'},
            { id: 'M', onestop_id: 'r-dr5r-m', color: '', stops: new Set(),
                name: '', abbreviation: 'M'},
            { id: 'G', onestop_id: 'r-dr5r-g', color: '', stops: new Set(),
                name: '', abbreviation: 'G'},
            { id: 'J', onestop_id: 'r-dr5r-j', color: '', stops: new Set(),
                name: '', abbreviation: 'J'},
            { id: 'Z', onestop_id: 'r-dr5r-z', color: '', stops: new Set(),
                name: '', abbreviation: 'Z'},
            { id: 'L', onestop_id: 'r-dr5r-l', color: '', stops: new Set(),
                name: '', abbreviation: 'L'},
            { id: 'N', onestop_id: 'r-dr5r-n', color: '', stops: new Set(),
                name: '', abbreviation: 'N'},
            { id: 'Q', onestop_id: 'r-dr5r-q', color: '', stops: new Set(),
                name: '', abbreviation: 'Q'},
            { id: 'R', onestop_id: 'r-dr5r-r', color: '', stops: new Set(),
                name: '', abbreviation: 'R'},
            { id: 'W', onestop_id: 'r-dr5r-w', color: '', stops: new Set(),
                name: '', abbreviation: 'W'},
            { id: 'GS', onestop_id: 'r-dr5ru7-s', color: '', stops: new Set(),
                name: '', abbreviation: 'GS'},
            { id: 'FS', onestop_id: 'r-dr5rm-s', color: '', stops: new Set(),
                name: '', abbreviation: 'FS'},
            { id: 'H', onestop_id: 'r-dr5wb-s', color: '', stops: new Set(),
                name: '', abbreviation: 'H'},
            { id: '1', onestop_id: 'r-dr72-1', color: '', stops: new Set(),
                name: '', abbreviation: '1'},
            { id: '2', onestop_id: 'r-dr5r-2', color: '', stops: new Set(),
                name: '', abbreviation: '2'},
            { id: '3', onestop_id: 'r-dr5r-3', color: '', stops: new Set(),
                name: '', abbreviation: '3'},
            { id: '4', onestop_id: 'r-dr5r-4', color: '', stops: new Set(),
                name: '', abbreviation: '4'},
            { id: '5', onestop_id: 'r-dr5r-5', color: '', stops: new Set(),
                name: '', abbreviation: '5'},
            { id: '6', onestop_id: 'r-dr72-6', color: '', stops: new Set(),
                name: '', abbreviation: '6'},
            { id: '6X', onestop_id: 'r-dr72-6x', color: '', stops: new Set(),
                name: '', abbreviation: '6X'},
            { id: '7', onestop_id: 'r-dr5r-7', color: '', stops: new Set(),
                name: '', abbreviation: '7'},
            { id: '7X', onestop_id: 'r-dr5r-7x', color: '', stops: new Set(),
                name: '', abbreviation: '7X'},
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
    bearing: 0,
    attributionControl: false,
    // keeps the last frame readable so the map canvas can be recorded/exported
    canvasContextAttributes: { preserveDrawingBuffer: true }
    }
);

map.addControl(new maplibregl.NavigationControl());
map.addControl(
    new maplibregl.AttributionControl({ compact: true }),
    'top-right'
);

const attributionButton = map.getContainer().querySelector('.maplibregl-ctrl-attrib-button');
attributionButton?.click();

// for travel info pop-up
const travel_card = document.createElement('div');
travel_card.id = 'travel-card';
travel_card.hidden = true;
map.getContainer().appendChild(travel_card);

// ---------------------------------------------------------------------------
// Network data (filled in by initializeMap, used by the letter functions)
// ---------------------------------------------------------------------------
const STATIONS = {
    boston: new Map(),
    paris: new Map(),
    tokyo: new Map(),
    nyc: new Map(),
};

const routes = city.routes;

const route_segments = new Map(); // {from, {to, [{line_id, coordinates, avg_duration},...]}}
// ^ segments include coordinates for stations at start and end

const stations = STATIONS[city_key] ?? {};; // {station name, {name, coordinates, lines: Set of line ids}}

/// Start /// Separate routes by time categories
function maximalPatterns(patterns) {
    const sets = patterns.map(p => new Set(p.stops.map(s => s.key)));

    return patterns.filter((_, i) => !sets.some((other, j) =>
        j !== i && sets[i].size < other.size && [...sets[i]].every(name => other.has(name))
    ));
}

// time categories (hour of day a trip starts, 0-23)
const TIME_CATEGORIES = {
    all: {label: 'Operating hours', start: 0, end: 24 },
    am_rush: { label: 'Morning rush', start: 6, end: 10 },
    midday: { label: 'Midday', start: 10, end: 16 },
    pm_rush: { label: 'Evening rush', start: 16, end: 20 },
    evening: { label: 'Evening', start: 20, end: 24 },
    late: { label: 'Late night', start: 0, end: 6 },
};

const requested_time = new URLSearchParams(window.location.search).get('time');
// const time_key = requested_time in TIME_CATEGORIES ? requested_time : 'all';
const time_key = 'all';

if (requested_time) {
    const params = new URLSearchParams(window.location.search);
    params.delete('time');

    const query = params.toString();
    history.replaceState(null, '', query ? `?${query}` : window.location.pathname);
}

// category given route hour falls in
function categoryOfHour(hour) {
    for (const [key, cat] of Object.entries(TIME_CATEGORIES)) {
        if (key === 'all') {
            continue;
        }

        if (hour >= cat.start && hour < cat.end) {
            return key;
        }
    }
    return null;
}

const tripCount = timetable => timetable?.arrival_times?.values?.[0]?.length ?? 0;

// hour (0-23) trip number `t` starts and departure from the first stop
function tripStartHour(timetable, t) {
    const time = timetable.departure_times?.values?.[0]?.[t] ?? timetable.arrival_times?.values?.[0]?.[t];

    return time ? Number(String(time).split(':')[0]) % 24 : null; // % 24 since GTFS time can be more than 24:00:00
}

// filtered timetable with only trips (columns) listed in `keep`
function filterTimetable(timetable, keep) {
    const pick = row => keep.map(t => row[t]);
    const block = b => (b ? { ...b, values: b.values.map(pick) } : b);

    return {
        ...timetable,
        arrival_times: block(timetable.arrival_times),
        departure_times: block(timetable.departure_times),
        shape_distances: block(timetable.shape_distances),
        trips: timetable.trips?.length === tripCount(timetable)
            ? keep.map(t => timetable.trips[t])
            : timetable.trips
    };
}

// keep only trips that start in chosen category
function patternsForTime(patterns) {
    if (time_key === 'all') {
        return patterns;
    }

    return patterns
        .map(patt => {
            const tt = patt.timetable;

            // no timetable data, no match
            if (!tt) { 
                return null;
            } 

            const keep = [];
            for (let t = 0; t < tripCount(tt); t++) {
                const hour = tripStartHour(tt, t);

                if (hour !== null && categoryOfHour(hour) === time_key) {
                    keep.push(t);
                }
            }
            return { ...patt, timetable: filterTimetable(tt, keep) };
        })
        .filter(patt => (patt !== null) && (tripCount(patt.timetable) > 0));
}

/// End /// Separate routes by time categories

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

function drawStations(stations) {
    map.addSource('stations', {
        type: 'geojson',
        data: {
            type: 'FeatureCollection',
            features: [...stations.values()].map(s => ({
                type: 'Feature',
                geometry: { type: 'Point', coordinates: s.coordinates },
                properties: { name: s.name, label: displayName(s.name), line_count: s.lines.size }
            }))
        }
    });

    map.addLayer({
        id: 'stations_layer',
        type: 'circle',
        source: 'stations',
        paint: {
            'circle-radius': ['case', ['>', ['get', 'line_count'], 1], 5, 2],
            'circle-color': '#FFFFFF',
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
            'text-field': ['get', 'label'],
            'text-font': ['Helvetica Regular'],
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

// where along segment a-b (0 = at a, 1 = at b) is closest to point p
function closestFraction(p, a, b) {
    const kx = Math.cos(a[1] * Math.PI / 180); // longitude degrees are shorter than latitude degrees
    const dx = (b[0] - a[0]) * kx;
    const dy = b[1] - a[1];
    const length2 = dx * dx + dy * dy;
    if (length2 === 0) return 0;
    const t = ((p[0] - a[0]) * kx * dx + (p[1] - a[1]) * dy) / length2;
    return Math.min(1, Math.max(0, t));
}

// Cut one trip pattern's track into one piece per pair of consecutive stops.
// Each stop is matched to the closest point ON the track, not just the closest corner
// point: the data often has long straight stretches between corners, so a station's
// nearest corner can be hundreds of meters (or kilometers) away. Matching searches
// forward from the previous stop, with a small penalty for skipping ahead along the
// track so it doesn't jump to a later pass near the same spot.
const SKIP_PENALTY = 0.01; // per km of track skipped

function segmentPattern(pattern_data, route_id) {
    const coord = pattern_data.shapes[0].geometry.coordinates;
    const stops = pattern_data.stops;
    if (coord.length < 2) return [];

    const totals = cumulativeKm(coord); // distance along the track at each corner point

    // where the previous stop matched: segment index + fraction along that segment
    let from_ix = 0, from_t = 0;

    const matches = stops.map(stop => {
        const p = stop.geometry.coordinates;
        const start_km = totals[from_ix] + (totals[from_ix + 1] - totals[from_ix]) * from_t;
        let best = null;

        for (let i = from_ix; i < coord.length - 1; i++) {
            let t = closestFraction(p, coord[i], coord[i + 1]);
            if (i === from_ix) t = Math.max(t, from_t); // never go backwards

            const point = [
                coord[i][0] + (coord[i + 1][0] - coord[i][0]) * t,
                coord[i][1] + (coord[i + 1][1] - coord[i][1]) * t
            ];
            const along_km = totals[i] + (totals[i + 1] - totals[i]) * t;
            const cost = distanceKm(p, point) + SKIP_PENALTY * (along_km - start_km);

            if (best === null || cost < best.cost) best = { i, t, point, cost };
        }

        from_ix = best.i;
        from_t = best.t;
        return best;
    });

    // one segment for each consecutive pair of stops, starting and ending exactly at the stops
    return matches.slice(1).map((end, k) => ({
        from: stops[k].key,
        to: stops[k + 1].key,
        line: route_id,
        coordinates: [matches[k].point, ...coord.slice(matches[k].i + 1, end.i + 1), end.point]
    }));
}

const trackKm = coordinates => cumulativeKm(coordinates).at(-1);

// Some trips in the source data have tracks that wander off: e.g. Paris Line 14 runs
// from Chatelet all the way back to Orly before reaching Pyramides. A piece of track
// that's much longer than the straight distance between its two stations is treated
// as wrong: use the same piece from the other direction instead, or a straight line.
function looksWrong(coordinates) {
    const track = trackKm(coordinates);
    const straight = distanceKm(coordinates[0], coordinates.at(-1));
    return track > 3 * straight && track - straight > 0.5;
}

function cleanUpSegments() {
    for (const [from, to_neighbors] of route_segments) {
        for (const [to, entries] of to_neighbors) {
            for (const ent of entries) {
                if (!looksWrong(ent.coordinates)) continue;

                const reverse = route_segments.get(to)?.get(from)?.find(e => e.line_id === ent.line_id);
                ent.coordinates = reverse && !looksWrong(reverse.coordinates)
                    ? [...reverse.coordinates].reverse()
                    : [ent.coordinates[0], ent.coordinates.at(-1)];
                console.info(`[data] fixed a wandering piece of track: ${ent.line_id} ${from} -> ${to}`);
            }
        }
    }
}


// A big station is really several platforms, one per line, sometimes hundreds of
// meters apart (Tokyo's 新宿: ~490 m, Paris' Châtelet: ~360 m). To make lines meet at
// stations the way they do on a transit map, every station gets ONE point (the middle
// of where its lines reach it) and each piece of track is gently bent so it starts and
// ends exactly there. Lines keep their real shape; only the ends shift a little.
function snapToStations() {
    // where each line's track reaches each station: station -> line -> [points]
    const reach = new Map();
    const add = (name, line_id, point) => {
        if (!reach.has(name)) reach.set(name, new Map());
        const by_line = reach.get(name);
        if (!by_line.has(line_id)) by_line.set(line_id, []);
        by_line.get(line_id).push(point);
    };
    for (const [from, to_neighbors] of route_segments) {
        for (const [to, entries] of to_neighbors) {
            for (const ent of entries) {
                add(from, ent.line_id, ent.coordinates[0]);
                add(to, ent.line_id, ent.coordinates.at(-1));
            }
        }
    }

    // one point per station: average per line first, so every line counts equally
    const average = points => [
        points.reduce((sum, p) => sum + p[0], 0) / points.length,
        points.reduce((sum, p) => sum + p[1], 0) / points.length
    ];
    const station_point = new Map();
    for (const [name, by_line] of reach) {
        station_point.set(name, average([...by_line.values()].map(average)));
    }

    // bend every piece so it runs from its "from" station point to its "to" station point
    for (const [from, to_neighbors] of route_segments) {
        for (const [to, entries] of to_neighbors) {
            for (const ent of entries) {
                ent.coordinates = bendToFit(ent.coordinates, station_point.get(from), station_point.get(to));
            }
        }
    }

    // and put the station dots there
    for (const [name, station] of stations) {
        if (station_point.has(name)) station.coordinates = station_point.get(name);
    }
}

// Each piece of track appears several times in the data: once per direction, and once
// per branch where branches share track (Boston's Green B/C/D/E downtown). Their recorded
// shapes differ slightly, which drew as several thin strands side by side. Pieces that
// join the same two stations in the same color now all use one shape (the shortest).
// Different-colored lines keep their own shapes, so parallel lines stay visible.
function mergeDuplicateTracks() {
    const pieceKey = (from, to, line_id) =>
        [from, to].sort().join(' | ') + ' | ' + lineColor(line_id);
    const forwards = (from, to, coordinates) =>
        from < to ? coordinates : [...coordinates].reverse();   // same direction for every copy

    const chosen = new Map(); // key -> one shape, running from the alphabetically first station
    for (const [from, to_neighbors] of route_segments) {
        for (const [to, entries] of to_neighbors) {
            for (const ent of entries) {
                const key = pieceKey(from, to, ent.line_id);
                const shape = forwards(from, to, ent.coordinates);
                if (!chosen.has(key) || trackKm(shape) < trackKm(chosen.get(key))) chosen.set(key, shape);
            }
        }
    }

    for (const [from, to_neighbors] of route_segments) {
        for (const [to, entries] of to_neighbors) {
            for (const ent of entries) {
                ent.coordinates = forwards(from, to, chosen.get(pieceKey(from, to, ent.line_id)));
            }
        }
    }
}

// shift a line so its first point lands on `start` and its last on `end`,
// spreading the shift smoothly along the line (no kinks)
function bendToFit(coordinates, start, end) {
    const totals = cumulativeKm(coordinates);
    const length = totals.at(-1);
    const first = coordinates[0];
    const last = coordinates.at(-1);
    const shift_start = [start[0] - first[0], start[1] - first[1]];
    const shift_end = [end[0] - last[0], end[1] - last[1]];

    return coordinates.map((point, i) => {
        const f = length > 0 ? totals[i] / length : i / Math.max(coordinates.length - 1, 1);
        return [
            point[0] + shift_start[0] + (shift_end[0] - shift_start[0]) * f,
            point[1] + shift_start[1] + (shift_end[1] - shift_start[1]) * f
        ];
    });
}


async function initializeMap() {
    await loadStationNames();

    const all_routes = await loadRoute(city.folder, 'routes.json');

    const route_files = await Promise.all(
        routes.map(r => loadRoute(city.folder, `${r.id.toLowerCase()}.json`).catch(() => null))
    );

    // save hex color per line/route
    for (const route of routes)  {
        const found_route = all_routes.routes.find(
            a_route => a_route.onestop_id === route.onestop_id
        );

        route.color = found_route ? found_route.route_color : 'FFFFFF';
        
        if (route.name === '') {
            route.name = found_route ? found_route.route_long_name : '';
        }
    }

    // load all routes and segment them into station-to-station pieces
    for (const [i, route] of routes.entries())  {
        const lowercase_id = route.id.toLowerCase();

        // skip data file not found instead of stopping whole map
        const route_data = route_files[i];
        if (!route_data) {
            console.warn(`Skipping ${route.id}: no data in public/${city.folder}/${lowercase_id}.json yet`);
            continue;
        }
        route.loaded = true;

        // filter route pattern
        const filtered = patternsForTime(route_data.routes[0].patterns);
        route.trips = filtered.reduce((n, p) => n + (p.timetable ? tripCount(p.timetable) : 0), 0);

        for (const patt of filtered) {
            for (const stop of patt.stops) {
                stop.key = canonicalName(stop.stop_name, stop.geometry.coordinates);
            }
        }

        const patterns = maximalPatterns(filtered);

        // segment route coordinates by "stop"/station
        for (const patt of patterns) {
            const segments = segmentPattern(patt, route.id)

            for (const seg of segments) {
                const from = seg.from;
                const to = seg.to;

                // outer key 'from'
                if (!route_segments.has(from)) {
                    route_segments.set(from, new Map());
                }
                const to_neighbors = route_segments.get(from);

                // inner key 'to'
                if (!to_neighbors.has(to)) {
                    to_neighbors.set(to, []);
                }
                const entries = to_neighbors.get(to);

                // one entry per line; if several patterns cover this piece, keep the shortest
                // copy (a wandering track in the data is always longer than the real one)
                const existing = entries.find(ent => ent.line_id === route.id);
                if (!existing) {
                    entries.push({ line_id: route.id, coordinates: seg.coordinates, avg_duration: 0});
                } else if (trackKm(seg.coordinates) < trackKm(existing.coordinates)) {
                    existing.coordinates = seg.coordinates;
                }
            }

            const timetable = patt.timetable;
            const durations = timetable ? patternTravelTimes(timetable) : null;

            for (const stop of patt.stops) {
                route.stops.add(stop);

                const name = stop.key;

                if (!stations.has(name)) {
                    stations.set(name, {
                        name: name,
                        coordinates: stop.geometry.coordinates,
                        lines: new Set()
                    });
                }

                stations.get(name).lines.add(route.id);
            }

            // // Start // // Find travel duration between current stop and next stop
            // assumes timetable index for arrival and departure corresponds with index for stops 

            for (let i = 0; i < patt.stops.length - 1; i++) {
                const name = patt.stops[i].key;
                const next_name = patt.stops[i + 1].key;

                const entry = route_segments.get(name)?.get(next_name)?.find(ent => ent.line_id === route.id);
                if (!entry) {
                    continue;
                }

                const duration = durations ? durations[i] : null;
                if (duration !== null) {
                    entry.avg_duration = duration;
                }
            }

            // // End // // Find travel duration between current stop and next stop
        }
    }

    cleanUpSegments();
    snapToStations();
    mergeDuplicateTracks();

    // draw all routes from their cleaned-up pieces, so the map matches what letters use
    for (const route of routes) {
        if (!route.loaded) {
            continue;
        }

        const pieces = [];
        for (const to_neighbors of route_segments.values()) {
            for (const entries of to_neighbors.values()) {
                for (const ent of entries) {
                    if (ent.line_id === route.id) {
                        pieces.push(ent.coordinates);
                    }
                }
            }
        }
        if (pieces.length === 0) {
            continue; // no service during chosen time category
        }

        drawRoute(pieces, route.id.toLowerCase(), route.color);
    }

    drawStations(stations);
}


// ---------------------------------------------------------------------------
// Letters: station list -> segments -> drawn on the map
// ---------------------------------------------------------------------------

const LETTER_LINE_WIDTH = 6;
const MUTED_LINE_COLOR = '8c8c8c'; // network color while a letter is shown (light enough to see on the dark map)
const FIT_PADDING = { top: 60, bottom: 60, left: 280, right: 60 }; // left leaves room for the panel

let letter_layer_ids = []; // source ids of the letter currently on the map
let animation_run = 0;     // bumped to cancel an animation that's still running

// hex color (no '#') of a line, from the routes const
function lineColor(line_id) {
    const route = routes.find(r => r.id === line_id);
    return route ? route.color : 'FFFFFF';
}

const english_names = new Map();
async function loadStationNames() {
    try {
        const data = await loadRoute(city.folder, 'station_names_en.json');
        for (const [original, english] of Object.entries(data)) {
            if (english) english_names.set(looseName(original), english);
        }
    } catch {
        // no file necessary
    }
}
const displayName = name => english_names.get(looseName(name.replace(/ #\d+$/, ''))) ?? name.replace(/ #\d+$/, '');

// for "did you mean": ignore case, accents, and kanji/kana variants the data spells differently
// (e.g. the Tokyo data writes 麴町, most keyboards type 麹町)
function looseName(name) {
    return name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
        .replace(/麹/g, '麴').replace(/ヶ/g, 'ケ').replace(/髙/g, '高').replace(/﨑/g, '崎');
}

// The same station can be spelled slightly differently by different operators
// (Tokyo: Toei writes 市ヶ谷, Tokyo Metro writes 市ケ谷). Those are treated as one
// station, so you can transfer there, and either spelling works in letters.js.
const station_aliases = new Map(); /// loose spelling -> [{ key, coordinates }, ...]
const SAME_STATION_KM = 0.4; // km threshold for whether it's actually same station

function canonicalName(name, coordinates) {
    const loose = looseName(name);
    if (!station_aliases.has(loose)) {
        station_aliases.set(loose, []);
    }
    const group = station_aliases.get(loose);

    if (!coordinates) {
        return group[0]?.key ?? name;
    }

    const near = group.find(g => distanceKm(g.coordinates, coordinates) < SAME_STATION_KM);
    if (near) {
        return near.key;
    }

    // first one keeps plain name, further get " #2", " #3", etc.
    const key = group.length === 0 ? name : `${name} #${group.length + 1}`;
    group.push({ key, coordinates });
    return key;
}

// the station's name as used in route_segments/stations (accepts other spellings)
function resolveStation(name) {
    if (stations.has(name)) return name;

    const loose = looseName(name);
    const alias = station_aliases.get(loose)?.[0]?.key;
    if (alias && stations.has(alias)) return alias;

    const guess = [...stations.keys()].find(s => looseName(s) === loose)
        ?? [...stations.keys()].find(s => looseName(s).startsWith(loose.split(' ')[0]));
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

// stations from `from` to `to` on highest-layer line that connects them
// // direct hop when that line has one, otherwise stations in between
function fillInStations(from, to, wanted_line = null) {
    const options = lineOptions(from, to); // highest layer first
    const line_id = options.includes(wanted_line) ? wanted_line : options[0];

    if (line_id) {
        const path = findPathOnLine(from, to, line_id);
        if (path.length > 2) {
            console.info(`[letters] filled in ${from} -> ${to} on ${line_id}: ${path.join(' -> ')}`);
        }
        return { path, line_id };
    }

    const neighbors = [...(route_segments.get(from)?.keys() ?? [])].join(', ');
    throw new Error(`No single line connects "${from}" to "${to}". `
        + `From ${from} you can ride to: ${neighbors}.`);
}

// one stroke = list of station names -> list of segments
// segment: {from, to, line_id, coordinates, color, distance_km}
function buildStroke(station_list, line_list = []) {
    const segments = [];
    // let current_line = null; // prefer staying on the same train

    for (let i = 0; i < station_list.length - 1; i++) {
        const from = resolveStation(station_list[i]);
        const to = resolveStation(station_list[i + 1]);
        if (from === to) continue;

        // // outer key: from, inner key: to
        // let path = [from, to];
        // if (!route_segments.get(from).has(to)) {
        //     const filled = fillInStations(from, to, current_line);
        //     path = filled.path;
        //     current_line = filled.line_id;
        // }

        // // direct hop or filled in, always on highest-layer line that connects them
        // const filled = fillInStations(from, to);
        // const path = filled.path;
        // current_line = filled.line_id;

        // the saved line for this hop if it still connects them, else the top layer
        const { path, line_id } = fillInStations(from, to, line_list[i + 1]);

        for (let k = 0; k < path.length - 1; k++) {
            const entries = route_segments.get(path[k]).get(path[k + 1]);
            const entry = entries.find(ent => ent.line_id === line_id) ?? entries[0];
            // current_line = entry.line_id;

            // Pieces meet exactly at stations (see snapToStations); this is only a safety
            // net that joins any leftover gap so the stroke always stays in one piece.
            let coordinates = entry.coordinates;
            const previous = segments.at(-1);
            if (previous && distanceKm(previous.coordinates.at(-1), coordinates[0]) > 0.005) {
                coordinates = [previous.coordinates.at(-1), ...coordinates];
            }

            segments.push({
                from: path[k],
                to: path[k + 1],
                line_id: entry.line_id,
                hop: i+1,
                coordinates,
                color: lineColor(entry.line_id),
                distance_km: trackKm(coordinates)
            });
        }
    }

    return segments;
}

// letter = list of strokes (or one stroke written as a plain list of stations)
// returns a list of strokes, each a list of segments
function buildLetter(letter) {
    // const strokes = typeof letter[0] === 'string' ? [letter] : letter;
    const strokes = Array.isArray(letter) ? letter : letter.strokes;
    const lines = Array.isArray(letter) ? [] : (letter.lines ?? []);

    return strokes.map((stroke, s) => {
        if (stroke.length < 2) {
            throw new Error(`Stroke ${s + 1} needs at least 2 stations.`);
        }
        return buildStroke(stroke, lines[s] ?? []);
    });
}

// layer routes must always be beneath of
function routeCeiling() {
    return (letter_layer_ids.length > 0) ? `${letter_layer_ids[0]}_layer` : 'stations_layer';
}

// for route circle key
let hovered_route = null;// route id currently hovered in key
let hovered_prev_width = null; // line width before hover
const key_active = new Set(); // routes used by letter on screen

function setKeyColor(route_id, color) {
    const circle = document.querySelector(`.route-key-color[data-route="${CSS.escape(route_id)}"]`);
    if (circle) {
        circle.style.setProperty('background-color', color, 'important');
    }
}

// for route circle key 
function markKeyActive(route_id) {
    key_active.add(route_id);
    setKeyColor(route_id, `#${lineColor(route_id)}`);
}

/// Start /// Map stacking order for routes
let route_order = routes.map(r => r.id); // last = highest layer
const priority = id => route_order.indexOf(id);

// put layers in route_order, just under ceiling
function stackRoutes() {
    const ceiling = routeCeiling();

    for (const id of route_order) {
        const layer_id = `${id.toLowerCase()}_layer`;

        if (map.getLayer(layer_id)) {
            map.moveLayer(layer_id, ceiling);
        }
    }
}

// ring on key circle of route that's on top
function markTopRoute() {
    const top = route_order.filter(id => map.getLayer(`${id.toLowerCase()}_layer`)).at(-1);
    document.querySelectorAll('.route-key-color').forEach(circle => {
        circle.classList.toggle('top', circle.dataset.route === top);
    });
}

function bringToFront(route_id) {
    route_order = route_order.filter(id => id !== route_id);
    route_order.push(route_id);

    stackRoutes();
    markTopRoute();
}

// line clicked -> bring to top and, in build mode,
// move the latest hop onto it if it can ride that line
function selectRoute(route_id) {
    bringToFront(route_id);

    const stroke = build.active ? build.strokes[0] : null;
    if (!stroke || stroke.length < 2) {
        return;
    }

    const last = stroke.length - 1;
    const from = resolveStation(stroke[last - 1]);
    const to = resolveStation(stroke[last]);

    if (lineOptions(from, to).includes(route_id)) {
        build.lines[0][last] = route_id;
        refreshBuild();
    }
}
/// End /// Map stacking order for routes


// show only one route in color, everything else muted
function highlightRoute(route_id) {
    const route = routes.find(r => r.id === route_id);
    const layer_id = `${route_id.toLowerCase()}_layer`;

    setKeyColor(route_id, `#${route.color}`);

    if (!map.getLayer(layer_id)) {
        return;
    }

    hovered_route = route_id;
    hovered_prev_width = map.getPaintProperty(layer_id, 'line-width');

    map.setPaintProperty(layer_id, 'line-color', `#${route.color}`);
    map.setPaintProperty(layer_id, 'line-width', hovered_prev_width*2);
    map.moveLayer(layer_id, routeCeiling());
}

function resetRouteHover() {
    const ceiling = routeCeiling();

    if (hovered_route !== null) {
        const layer_id = `${hovered_route.toLowerCase()}_layer`;
        if (map.getLayer(layer_id)) {
            map.setPaintProperty(layer_id, 'line-width', hovered_prev_width);
        }
        hovered_route = null;
    }

    // for (const route of routes) {
    //     const layer_id = `${route.id.toLowerCase()}_layer`;

    //     if (map.getLayer(layer_id)) {
    //         map.moveLayer(layer_id, ceiling); // in `routes` order
    //     }
    // }

    for (const route of routes) {
        const layer_id = `${route.id.toLowerCase()}_layer`;
        if (map.getLayer(layer_id)) {
            map.setPaintProperty(layer_id, 'line-width', hovered_prev_width);
        }
    }
    stackRoutes(); // restore layer order

    updateNetworkColor();
}

function setNetworkMuted(muted) {
    for (const route of routes) {
        const line_color = `#${muted ? MUTED_LINE_COLOR : route.color}`;
        const key_color = (!muted || key_active.has(route.id)) ? `#${route.color}` : `#${MUTED_LINE_COLOR}`;

        setKeyColor(route.id, key_color);

        const layer_id = `${route.id.toLowerCase()}_layer`;
        if (!map.getLayer(layer_id)) {
            continue; // line skipped
        }

        map.setPaintProperty(layer_id, 'line-color', line_color);
    }
}

function clearLetter() {
    animation_run++; // stops an animation that's still running

    for (const id of letter_layer_ids) {
        if (map.getLayer(`${id}_layer`)) map.removeLayer(`${id}_layer`);
        if (map.getSource(id)) map.removeSource(id);
    }
    letter_layer_ids = [];

    // clear set of route ids used in letter
    key_active.clear();
    updateNetworkColor();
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
    const { name = 'letter', hidden = false, fit = true, bearing } = options;
    const pass_count = new Map();

    const strokes = buildLetter(letter); // throws before anything is drawn if the letter is invalid
    clearLetter();

    const safe_name = String(name).replace(/[^A-Za-z0-9_-]/g, '_');
    strokes.forEach((stroke, s) => {
        stroke.forEach((seg, i) => {
            const pair = [seg.from, seg.to].sort().join('-');
            const passes = pass_count.get(pair) ?? 0;
            pass_count.set(pair, passes + 1);

            seg.source_id = `letter_${safe_name}_${s}_${i}`;
            drawRoute(hidden ? [] : [seg.coordinates], seg.source_id, seg.color,
                { width: LETTER_LINE_WIDTH*(passes+1), before_id: 'stations_layer' });
            letter_layer_ids.push(seg.source_id);
            if (!hidden) {
                markKeyActive(seg.line_id);
            }
        });
    });

    if (fit) map.fitBounds(letterBounds(strokes), { 
        padding: FIT_PADDING, 
        bearing: bearing ?? map.getBearing(),
        duration: 600 
    });

    return strokes;
}


// ---------------------------------------------------------------------------
// Letters: calculate additional information
// ---------------------------------------------------------------------------

// calculate travel time (sec) for letter strokes (using list of stations)
function travelDurationCalcSec(station_list, line_list = []) {
    const segments = buildStroke(station_list, line_list);

    return segments.reduce(
        (total, segment) => total +
            (route_segments.get(segment.from).get(segment.to).find(
                entry => entry.line_id === segment.line_id)?.avg_duration ?? 0),
        0
    );
}

// calculate total distance traveled (km) for letter strokes (using list of stations)
function travelDistanceKm(station_list, line_list = []) {
    const segments = buildStroke(station_list, line_list);

    return segments.reduce((total, segment) => total + segment.distance_km, 0);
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
            markKeyActive(seg.line_id); // route's circle gets color as drawing happens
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

const SAVED_KEY = 'savedLetters';

// saved letters live in localStorage as { city_key: { name: {bearing, strokes} } }
function readSaved() {
    try {
        return JSON.parse(localStorage.getItem(SAVED_KEY)) ?? {};
    } catch {
        return {};
    }
}

function writeSaved(all) {
    try {
        localStorage.setItem(SAVED_KEY, JSON.stringify(all));
    } catch (err) {
        console.warn('Could not save letters', err);
    }
}

const letters = { ...(LETTERS[city_key] ?? {}) };
let current_letter = null;

const saved_letters = {};
for (const [id, letter] of Object.entries(readSaved()[city_key] ?? {})) {
    saved_letters[`saved:${id}`] = { ...letter, label: letter.label ?? id };
}
Object.assign(letters, saved_letters);

const labelOf = key => letters[key]?.label ?? key; // name displayed on buttons and files

// additional information displayed for current letter
function setTravel(active = false) {
    // const status = document.getElementById('travel-info');
    // status.style.whiteSpace = 'pre-line';

    // const strokes = build.active ? buildStrokesToDraw() : (letters[current_letter]?.strokes ?? []);

    const letter = build.active ? buildDraft() : letters[current_letter];
    const strokes = letter?.strokes ?? [];
    const lines = letter?.lines ?? [];

    if (!active || strokes.length === 0) {
        travel_card.hidden = true;
        return;
    }

    // const strokes = build.strokes;
    // calculate total travel time (across all strokes)
    const totalSeconds = strokes.reduce((total, stroke, s) => total + travelDurationCalcSec(stroke, lines[s]), 0);
    // calculate total travel distance (across all strokes) in km
    const totalDistance = strokes.reduce((total, stroke, s) => total + travelDistanceKm(stroke, lines[s]), 0);    const totalMiles = totalDistance * 0.6214;
    // adding visual for bearing
    const bearing = build.active ? map.getBearing() : (letters[current_letter]?.bearing ?? map.getBearing());
            
    // if (active) {
    //     status.textContent = `Travel Time: ${formatTravelTime(totalSeconds)} \nTravel Distance: ${totalDistance} km \nBearing: ${bearing.toFixed(1)}°`;
    //     // Bearing: 0° for North up, 90° for East up
    // } else {
        // status.textContent = '';
    // }

    travel_card.textContent =
        `Orientation: ${bearing.toFixed(1)}°\n` +
        `Travel Time: ${formatTravelTime(totalSeconds)}\n` +
        `Travel Distance: ${totalMiles.toFixed(1)} miles`;
    travel_card.hidden = false;
}

function setStatus(text, is_error = false) {
    const status = document.getElementById('status');
    status.style.whiteSpace = 'pre-line';
    status.textContent = text;
    status.classList.toggle('error', is_error);

    setTravel(false);
}

function updateNetworkColor() {
    // const show_color = document.getElementById('color-network').checked;
    const letter_on_screen = current_letter !== null || build.active;
    // setNetworkMuted(letter_on_screen && !show_color);
    setNetworkMuted(letter_on_screen);
}

async function showLetter(key) {
    document.querySelectorAll('#letter-buttons button').forEach(b => {
        b.classList.toggle('active', b.dataset.letter === key);
    });
    current_letter = key;

    updateStationLabels();

    if (key === null) {
        clearLetter();
        updateNetworkColor();
        setStatus('');
        return;
    }

    try {
        updateNetworkColor();
        setStatus(`Drawing ${labelOf(key)}...`);
        const finished = await animateLetter(letters[key], { name: key, bearing: letters[key].bearing ?? 0 });
        if (finished) {
            // setStatus(`${key}: done`);
            setStatus(``);
            
            // build.strokes = (typeof letters[key][0] === 'string') ? [letters[key]] : letters[key];
            // build.strokes = letters[key].strokes;
            setTravel(true);
        }
    } catch (err) {
        console.error(err);
        setStatus(err.message, true);
    }
}

/// Start /// Save letter logic
const letter_buttons = new Map();

function addLetterButton(key) {
    const button = document.createElement('button');

    button.textContent = labelOf(key);
    button.dataset.letter = key;

    if (Object.hasOwn(saved_letters, key)) {
        button.dataset.saved = 'true';
        button.title = 'Own saved letter';
    }

    button.addEventListener('click', () => {
        if (build.active) {
            return loadLetterIntoBuild(key);
        }

        showLetter(current_letter === key ? null : key);
    });

    document.getElementById('letter-buttons').appendChild(button);
    letter_buttons.set(key, button);
}

// alphabetize letter order visually (official + saved)
function sortLetterButtons() {
    const container = document.getElementById('letter-buttons');

    const sorted = [...letter_buttons.values()].sort((a, b) => {
        const by_name = a.textContent.localeCompare(b.textContent, undefined, { numeric: true, sensitivity: 'base' });
        
        if (by_name !== 0) {
            return by_name;
        }

        // if same letter, official letter goes first
        return (a.dataset.saved === 'true') - (b.dataset.saved === 'true');
    });

    for (const button of sorted) container.appendChild(button); // appending an existing element moves it
}

// toogle to hide non user created letters
function applyLetterFilter() {
    const hide_official = document.getElementById('only-mine').checked;

    for (const button of letter_buttons.values()) {
        button.hidden = hide_official && (button.dataset.saved !== 'true');
    }
}

// toggle only visible in cities with >= 1 saved user letter
function updateMineToggle() {
    const has_saved = Object.keys(saved_letters).length > 0;

    document.getElementById('mine-label').hidden = !has_saved;
    document.getElementById('delete-letter').hidden = !has_saved;

    if (!has_saved) {
        document.getElementById('only-mine').checked = false;
    }
    applyLetterFilter();
}

function saveLetter(label, letter) {
    // saving a name you already saved replaces that saved letter
    let key = Object.keys(saved_letters).find(k => saved_letters[k].label === label);
    const is_new = !key;

    if (is_new) {
        key = `saved:${Date.now().toString(36)}`;
    }

    const entry = { ...letter, label };
    letters[key] = entry;
    saved_letters[key] = entry;

    const all = readSaved();
    all[city_key] = Object.fromEntries(
        Object.entries(saved_letters).map(([k, l]) => [k.slice('saved:'.length), l])
    );
    writeSaved(all);

    if (is_new) {
        addLetterButton(key);
    }
    sortLetterButtons();
    updateMineToggle();
}

function persistSaved() {
    const all = readSaved();

    all[city_key] = Object.fromEntries(
        Object.entries(saved_letters).map(([k, l]) => [k.slice('saved:'.length), l])
    );

    writeSaved(all);
}
/// End /// Save letter logic


function buildPanel() {
    // city switcher: reloads the page with ?city=...
    const city_container = document.getElementById('city-buttons');
    for (const [key, info] of Object.entries(CITIES)) {
        const button = document.createElement('button');
        button.textContent = info.name;
        button.classList.toggle('active', key === city_key);
        button.addEventListener('click', () => {
            if (key !== city_key) {
                sessionStorage.setItem('buildActive', String(build.active));
                const params = new URLSearchParams(window.location.search);
                params.set('city', key);
                window.location.search = params.toString();
                // window.location.search = `?city=${key}`;
            }
        });
        city_container.appendChild(button);
    }

    if (Object.keys(letters).length === 0) {
        setStatus(`No ${city.name} letters yet. Add them in src/letters.js.`);
    }

    // const container = document.getElementById('letter-buttons');
    // for (const key of Object.keys(letters)) {
    //     const button = document.createElement('button');
    //     button.textContent = key;
    //     button.dataset.letter = key;
    //     // clicking the letter that's showing turns it off (toggle)
    //     button.addEventListener('click', () => {
    //         if (build.active) return loadLetterIntoBuild(key);
    //         showLetter(current_letter === key ? null : key);
    //     });
    //     container.appendChild(button);
    // }

    for (const key of Object.keys(letters)) {
        addLetterButton(key);
    }
    sortLetterButtons();

    // document.getElementById('color-network').addEventListener('change', updateNetworkColor);
    document.getElementById('plain-map').addEventListener('change', event => setPlainMap(event.target.checked));
    document.getElementById('hide-names').addEventListener('change', updateStationLabels);

    document.getElementById('replay').addEventListener('click', () => {
        if (current_letter !== null) showLetter(current_letter);
    });

    document.getElementById('record').addEventListener('click', async () => {
        if (current_letter === null) return setStatus('Pick a letter first.', true);
        const key = current_letter;
        setStatus(`Recording ${labelOf(key)}... keep this tab visible`);
        try {
            // frame the letter before recording starts, so the video opens on it
            clearLetter();
            map.fitBounds(letterBounds(buildLetter(letters[key])), { padding: FIT_PADDING, bearing: letters[key].bearing ?? 0, duration: 0 });
            await Promise.race([new Promise(resolve => map.once('idle', resolve)), sleep(3000)]);

            const filename = await recordCanvas(
                map.getCanvas(),
                () => animateLetter(letters[key], { name: key, fit: false }),
                `letter_${labelOf(key)}`,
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
        downloadLetterSVG(buildLetter(letters[current_letter]), `letter_${labelOf(current_letter)}.svg`);
        setStatus(`Saved letter_${labelOf(current_letter)}.svg`);
    });

    document.getElementById('delete-letter').addEventListener('click', () => {
        if (current_letter === null) {
            return setStatus('Pick one of your letters first.', true);
        }

        const key = current_letter;

        // letters.js = official alphabet // never deletable
        if (!Object.hasOwn(saved_letters, key)) {
            return setStatus("Official Metro Alphabet is not deletable", true);
        }

        const label = labelOf(key);
        showLetter(null); // turn off + clear map

        delete letters[key];
        delete saved_letters[key];
        persistSaved();

        letter_buttons.get(key)?.remove();
        letter_buttons.delete(key);
        updateMineToggle(); // hide toggle if it was last saved letter

        setStatus(`Deleted "${label}".`);
    });

    document.getElementById('only-mine').addEventListener('change', () => {
        applyLetterFilter();

        // letter on screen that just got filtered out = turned off
        const hidden_now = (current_letter !== null) && (letter_buttons.get(current_letter)?.hidden);
        if (hidden_now) {
            showLetter(null);
        }
    });
    updateMineToggle();

    document.getElementById('rules-toggle').addEventListener('click', () => {
        setBuildMode(!build.active);
    });

    // /// Start /// for "Time of day"
    // const time_select = document.getElementById('time-category');
    // for (const [key, cat] of Object.entries(TIME_CATEGORIES)) {
    //     const option = document.createElement('option');
    //     option.value = key;
    //     option.textContent = cat.label;
    //     option.selected = key === time_key;
    //     time_select.appendChild(option);
    // }

    // // network is rebuilt for new category, so the page reloads (like switching city)
    // time_select.addEventListener('change', () => {
    //     sessionStorage.setItem('buildActive', String(build.active));
    //     const params = new URLSearchParams(window.location.search);
    //     params.set('time', time_select.value);
    //     window.location.search = params.toString();
    // });

    // /// End /// for "Time of day"
}

// creates key/list of all routes and their colors
function buildRouteKey() {
    const route_container = document.getElementById('city-lines');
    const route_groups = new Map();
    const color_order = [];

    for (const route of routes) {
        if (route_groups.has(route.color)) {
            route_groups.get(route.color).push(route);
        } else {
            route_groups.set(route.color,[route]);
        }

        if (!color_order.includes(route.color)) {
            color_order.push(route.color);
        }
    }

    for (const color of color_order) {
        const grouped_routes = route_groups.get(color);

        const item = document.createElement('div');
        item.className = 'route-key-item';

        for (const route of grouped_routes) {
            const circle = document.createElement('span');

            circle.className = 'route-key-color';
            circle.style.backgroundColor = `#${route.color}`;
            circle.dataset.route = route.id;

            if (route.abbreviation.includes('-')) {
                const [left, right] = route.abbreviation.split('-');
                const main_text = document.createElement('span');
                main_text.textContent = left;

                const sub_text = document.createElement('span');
                sub_text.className = 'route-key-subtext';
                sub_text.textContent = right;

                circle.append(main_text, sub_text);
            } else {
                circle.textContent = route.abbreviation;
            }
            circle.title = route.name;
            circle.addEventListener('mouseenter', () => highlightRoute(route.id));
            circle.addEventListener('mouseleave', resetRouteHover);

            item.append(circle);
        }
        route_container.appendChild(item);
    }

    const button = document.getElementById('route-key-button');

    button.addEventListener('click', () => {
        const is_hidden = route_container.hidden;

        route_container.hidden = !is_hidden;
        button.classList.toggle('active', is_hidden);

        button.setAttribute('aria-expanded', String(is_hidden));
        button.setAttribute(
            'aria-label',
            is_hidden ? 'Hide route key' : 'Show route key'
        );
    });
}

// click route line, brings to top layer
let pending_routes = null;

// overlapping routes conflict; solution: collect and act once per click
function routeClicked(route_id) {
    if (!pending_routes) {
        pending_routes = new Set();
        setTimeout(() => {
            const ids = [...pending_routes];
            pending_routes = null;
            // lowest route under cursor; repeated clicks cycle through overlapping routes
            selectRoute(ids.sort((a, b) => priority(a) - priority(b))[0]);
        }, 0);
    }

    pending_routes.add(route_id);
}

function setUpRouteClicks() {
    for (const route of routes) {
        const layer = `${route.id.toLowerCase()}_layer`;
        if (!map.getLayer(layer)) continue;

        map.on('click', layer, event => {
            // in build mode, a click on a station is a station pick, not a line pick
            if (build.active && map.queryRenderedFeatures(event.point, { layers: ['stations_hit'] }).length > 0) return;
            routeClicked(route.id);
        });
        map.on('mouseenter', layer, () => { map.getCanvas().style.cursor = 'pointer'; });
        map.on('mouseleave', layer, () => { map.getCanvas().style.cursor = ''; });
    }
}

function lineOptions(from, to) {
    return [...stations.get(from).lines]
        .filter(line_id => findPathOnLine(from, to, line_id))
        .sort((a, b) => priority(b) - priority(a));
}


// ---------------------------------------------------------------------------
// Plain map: hide the basemap's streets, buildings and place names
// (keeps the background and water, so rivers and coastlines still show)
// ---------------------------------------------------------------------------

let basemap_layers = []; // filled in when the map loads, before our own layers are added

function rememberBasemapLayers() {
    basemap_layers = map.getStyle().layers.map(layer => ({
        id: layer.id,
        visibility: layer.layout?.visibility ?? 'visible',
        keep: layer.type === 'background' || ['water', 'waterway'].includes(layer['source-layer'])
    }));
}

function setPlainMap(plain) {
    for (const layer of basemap_layers) {
        if (layer.keep) continue;
        map.setLayoutProperty(layer.id, 'visibility', plain ? 'none' : layer.visibility);
    }
}

/// Start /// Station name visibility

// every station in letter on screen (build draft or selected letter)
function letterStationNames() {
    const letter = build.active
        ? { strokes: build.strokes, lines: build.lines }
        : letters[current_letter];

    const names = new Set();
    for (const [s, stroke] of (letter?.strokes ?? []).entries()) {
        // stations in letter
        for (const name of stroke) {
            try { names.add(resolveStation(name)); } catch { /* unknown name: skip */ }
        }

        // plus ones path passes through between them
        if (stroke.length >= 2) {
            try {
                for (const seg of buildStroke(stroke, letter.lines?.[s] ?? [])) {
                    names.add(seg.from);
                    names.add(seg.to);
                }
            } catch { /* invalid stroke: skip */ }
        }
    }
    return [...names];
}

// decides which station names are drawn
function updateStationLabels() {
    if (!map.getLayer('stations_labels')) return;

    const hide = document.getElementById('hide-names').checked;
    const letter_names = letterStationNames();
    const focus = build.focus ?? null; // set by refreshBuild: current station + reachable ones

    let filter = null;
    if (hide) {
        filter = ['in', ['get', 'name'], ['literal', letter_names]]; // only letter's stations
    } else if (focus) {
        filter = ['in', ['get', 'name'], ['literal', focus]];  // when in build mode, only highlighted ones
    }

    map.setFilter('stations_labels', filter);

    // own labels show at any zoom, so they're visible when map fitted to letter
    const any_zoom = focus || (hide && letter_names.length > 0);
    map.setLayerZoomRange('stations_labels', any_zoom ? 0 : 12, 24);
}

/// End /// Station name visibility

// ---------------------------------------------------------------------------
// Build mode: click stations on the map to design a letter
// ---------------------------------------------------------------------------

const build = {
    active: false,
    strokes: [],        // stations clicked, one list per stroke: [['Harvard', 'Davis'], ...]
    lines: [], // parallel to strokes (at i, line corresponds with station) // lines ridden when arriving at station
    // new_stroke: true    // true = the next click starts a new stroke
};

const BUILD_HIGHLIGHT = '#ffd400'; // reachable stations + current station
const station_popup = new maplibregl.Popup({ closeButton: false, closeOnClick: false, offset: 12 });

// every station you can ride to from `from` without changing trains
// (any line through `from`, either direction) - these are the stations you're allowed to click next
function reachableStations(from) {
    const reachable = new Set();

    for (const line_id of stations.get(from).lines) {
        const seen = new Set([from]);
        const queue = [from];
        while (queue.length > 0) {
            const here = queue.shift();
            for (const [next, entries] of route_segments.get(here) ?? []) {
                if (!seen.has(next) && entries.some(ent => ent.line_id === line_id)) {
                    seen.add(next);
                    reachable.add(next);
                    queue.push(next);
                }
            }
        }
    }
    return reachable;
}

// line ridden to arrive at each station of a stroke (null for first)
function arrivalLines(stroke, line_list = []) {
    const segments = buildStroke(stroke, line_list);
    return stroke.map((_, i) => (i === 0 ? null : segments.find(s => s.hop === i)?.line_id ?? null));
}

// draft letter: strokes with 2+ stations, plus their lines
function buildDraft() {
    const strokes = [];
    const lines = [];

    build.strokes.forEach((stroke, s) => {
        if (stroke.length >= 2) {
            strokes.push(stroke);
            lines.push(build.lines[s] ?? []);
        }
    });

    return { strokes, lines };
}

function buildStrokesToDraw() {
    return buildDraft().strokes;
}

// function buildStrokesToDraw() {
//     return build.strokes.filter(stroke => stroke.length >= 2);
// }



// the letter as text, ready to paste into src/letters.js
function buildCode() {
    const letter_bearing = map.getBearing().toFixed(1);
    const raw_name = document.getElementById('build-name').value.trim() || 'A';
    const name = /^[A-Za-z]$/.test(raw_name) ? raw_name : JSON.stringify(raw_name);

    const { strokes, lines } = buildDraft();
    const row = list => `                [${list.map(item => JSON.stringify(item)).join(', ')}],\n`;
    const station_rows = strokes.map(stroke => row(stroke));
    const line_rows = strokes.map((stroke, s) => row(arrivalLines(stroke, lines[s])));

    return `${name}: {\n            bearing: ${letter_bearing}, \n            strokes: [\n${station_rows.join('\n')}            ],\n            lines: [\n${line_rows.join('\n')}            ]\n        },`;
}

// show the stations in current stroke
function renderBuildList() {
    const list = document.getElementById('build-stations');
    list.replaceChildren();

    const stroke = build.strokes[0] ?? [];
    if (stroke.length === 0) {
        const empty = document.createElement('li');
        empty.textContent = 'No current stations in letter path';
        empty.className = 'placeholder';
        list.appendChild(empty);
        
        return;
    }

    // first station takes color of first hop
    const arrival = arrivalLines(stroke, build.lines[0] ?? []);
    let line_id = arrival.find(Boolean) ?? [...stations.get(resolveStation(stroke[0])).lines][0];

    stroke.forEach((name, i) => {
        if (i > 0 && arrival[i]) {
            line_id = arrival[i];
        }

        const item = document.createElement('li');
        item.textContent = `\t${displayName(name)}`;
        item.style.color = `#${lineColor(line_id)}`;
        item.classList.toggle('latest', i === stroke.length - 1);
        list.appendChild(item);
    });

    list.scrollTop = list.scrollHeight; // keep the newest station added in view
}

function refreshBuild() {
    // preview of the strokes so far
    const draft = buildDraft();
    const strokes = draft.strokes;
    if (build.active) {
        if (strokes.length > 0) drawLetter(draft, { name: 'build', fit: false });
        else clearLetter();
    }

    // highlight the current station and where you can go from it
    const last_stroke = build.strokes.at(-1);
    const current = !build.new_stroke && last_stroke ? last_stroke.at(-1) : null;
    const reachable = current ? [...reachableStations(current)] : (build.active ? [...stations.keys()] : []);
    map.setFilter('build_reachable', ['in', ['get', 'name'], ['literal', build.active ? reachable : []]]);
    map.setFilter('build_current', ['==', ['get', 'name'], build.active && current ? current : '']);

    // less clutter: only name the stations you can go to next, and fade the other station circles
    const focus = build.active && current ? [current, ...reachable] : null;
    const in_focus = ['in', ['get', 'name'], ['literal', focus ?? []]];
    build.focus = focus;
    updateStationLabels();
    // map.setFilter('stations_labels', focus ? in_focus : null);
    // map.setLayerZoomRange('stations_labels', focus ? 0 : 12, 24);
    map.setPaintProperty('stations_layer', 'circle-stroke-opacity', focus ? ['case', in_focus, 1, 0.3] : 1);

    document.getElementById('build-code').value = strokes.length > 0 ? buildCode() : '';
    renderBuildList();

    if (!build.active) return;
    if (current) {
        setStatus('');
        setTravel(true);
    } else {
        setStatus('');
    }
}

function onBuildClick(name) {
    // simplified logic from multiple stroke default to just 1 stroke
    if (build.strokes.length === 0) {
        build.strokes.push([]);
        build.lines.push([]);
    }

    const stroke = build.strokes[0];
    if (stroke.at(-1) === name) return;

    // line for this hop now fixed // using highest layer at current moment
    let line = null;
    if (stroke.length > 0) {
        try {
            line = fillInStations(resolveStation(stroke.at(-1)), resolveStation(name)).line_id;
        } catch (err) {
            return setStatus(err.message, true);
        }
    }

    // if (build.new_stroke || build.strokes.length === 0) {
    //     build.strokes.push([name]);
    //     build.new_stroke = false;
    //     return refreshBuild();
    // }

    // const stroke = build.strokes.at(-1);
    // if (stroke.at(-1) === name) return;

    // try {
    //     buildStroke([...stroke, name]); // same rules check drawLetter uses
    // } catch (err) {
    //     setStatus(err.message, true);
    //     return;
    // }
    
    stroke.push(name);
    build.lines[0].push(line);
    refreshBuild();
}

// in build mode // copy a letter's stations into builder
function loadLetterIntoBuild(key) {
    const letter = letters[key];

    try {
        build.strokes = letter.strokes.map(stroke => [...stroke]);
        build.lines = letter.strokes.map((stroke, s) => arrivalLines(stroke, letter.lines?.[s] ?? []));
        document.getElementById('build-name').value = labelOf(key);

        // frame it with the letter's own bearing, so the generated code matches the original
        map.fitBounds(letterBounds(buildLetter(letter)), {
            padding: FIT_PADDING,
            bearing: letter.bearing ?? 0,
            duration: 600
        });

        refreshBuild(); // draws the preview, fills the station list and the hidden code
    } catch (err) {
        console.error(err);
        build.strokes = [];
        build.lines = [];
        refreshBuild();
        setStatus(err.message, true);
    }
}

function setBuildMode(on) {
    build.active = on;
    document.getElementById('build-panel').hidden = !on;
    document.getElementById('build-toggle').classList.toggle('active', on);
    map.setLayoutProperty('stations_hit', 'visibility', on ? 'visible' : 'none');
    station_popup.remove();
    document.getElementById('view-actions').hidden = on;
    document.getElementById('build-actions').hidden = !on;
    document.getElementById('rules-panel').hidden = on;
    document.getElementById('rules-toggle').classList.toggle('active', !on);

    // plain map while building (you can still switch it off); back to how it was afterwards
    const plain_checkbox = document.getElementById('plain-map');
    if (on) {
        build.plain_before = plain_checkbox.checked;
        plain_checkbox.checked = true;
    } else {
        plain_checkbox.checked = build.plain_before ?? plain_checkbox.checked;
    }
    setPlainMap(plain_checkbox.checked);

    // hide station names while building (you can still turn them back on); back to how it was afterwards
    // afterwards back to how the user had it
    const names_checkbox = document.getElementById('hide-names');
    if (on) {
        build.names_before = names_checkbox.checked;
        names_checkbox.checked = true;
    } else {
        names_checkbox.checked = build.names_before ?? names_checkbox.checked;
    }
    updateStationLabels();

    if (on) {
        if (current_letter !== null) {
            // load the currently displayed letter into the builder
            loadLetterIntoBuild(current_letter);
        } else {
            // start with a blank letter
            build.strokes = [];
            build.lines = [];
            document.getElementById('build-name').value = 'A';
            refreshBuild();
        }
    } else {
        clearLetter();
        refreshBuild();
        setStatus('');
    }

    // if (on) {
    //     // // start from the letter on screen if there's no draft yet (so you can edit it)
    //     // if (build.strokes.length === 0 && current_letter !== null) {
    //     //     const letter = letters[current_letter];
    //     //     // build.strokes = (typeof letter[0] === 'string' ? [letter] : letter).map(stroke => [...stroke]);
    //     //     build.strokes = letter.strokes.map(stroke => [...stroke]);
    //     //     // build.new_stroke = false;
    //     //     document.getElementById('build-name').value = current_letter;
    //     // }
    //     // 
    //     build.strokes = [];
    //     build.lines = [];
    //     document.getElementById('build-name').value = 'A';
    //     // current_letter = null;
    //     // document.querySelectorAll('#letter-buttons button').forEach(b => b.classList.remove('active'));
    //     refreshBuild();
    // } else {
    //     clearLetter();
    //     refreshBuild();
    //     setStatus('');
    // }
    updateNetworkColor();
}

function setUpBuildMode() {
    // big invisible circles so small stations are easy to click
    map.addLayer({
        id: 'stations_hit',
        type: 'circle',
        source: 'stations',
        layout: { visibility: 'none' },
        paint: { 'circle-radius': 10, 'circle-opacity': 0 }
    });
    map.addLayer({
        id: 'build_reachable',
        type: 'circle',
        source: 'stations',
        filter: ['in', ['get', 'name'], ['literal', []]],
        paint: { 'circle-radius': 4, 'circle-color': BUILD_HIGHLIGHT, 'circle-opacity': 0.8 }
    }, 'stations_hit');
    map.addLayer({
        id: 'build_current',
        type: 'circle',
        source: 'stations',
        filter: ['==', ['get', 'name'], ''],
        paint: { 'circle-radius': 9, 'circle-color': '#00000000', 'circle-stroke-color': BUILD_HIGHLIGHT, 'circle-stroke-width': 3 }
    }, 'stations_hit');

    // click: pick the station closest to the mouse
    map.on('click', 'stations_hit', event => {
        const point = event.point;
        const nearest = event.features
            .map(f => ({ name: f.properties.name, d: map.project(f.geometry.coordinates).dist(point) }))
            .sort((a, b) => a.d - b.d)[0];
        if (nearest) onBuildClick(nearest.name);
    });

    // hover: show the station name
    map.on('mousemove', 'stations_hit', event => {
        map.getCanvas().style.cursor = 'pointer';
        const feature = event.features[0];
        station_popup.setLngLat(feature.geometry.coordinates).setText(displayName(feature.properties.name)).addTo(map);
    });
    map.on('mouseleave', 'stations_hit', () => {
        map.getCanvas().style.cursor = '';
        station_popup.remove();
    });

    // hide the name when the mouse leaves the map or the map moves
    map.on('mouseout', () => station_popup.remove());
    map.on('movestart', () => station_popup.remove());
    document.getElementById('panel').addEventListener('mouseenter', () => station_popup.remove());

    document.getElementById('build-toggle').addEventListener('click', () => setBuildMode(!build.active));

    document.getElementById('build-undo').addEventListener('click', () => {
        // simplied logic to default to 1 stroke
        if (build.strokes.length === 0) {
            return;
        }

        build.strokes[0].pop();
        build.lines[0]?.pop();
        if (build.strokes[0].length === 0) {
            build.strokes = [];
            build.lines = [];
        }

        // if (build.strokes[0].length === 0) {
        //     build.strokes = [];
        // }

        // if (build.new_stroke && build.strokes.length > 0) {
        //     build.new_stroke = false;          // undo pressing "New stroke"
        // } else if (build.strokes.length > 0) {
        //     build.strokes.at(-1).pop();
        //     if (build.strokes.at(-1).length === 0) {
        //         build.strokes.pop();
        //         build.new_stroke = build.strokes.length === 0;
        //     }
        // }
        refreshBuild();
    });

    // document.getElementById('build-stroke').addEventListener('click', () => {
    //     if (build.strokes.length > 0) build.new_stroke = true;
    //     refreshBuild();
    // });

    document.getElementById('build-clear').addEventListener('click', () => {
        build.strokes = [];
        build.lines = [];
        // build.new_stroke = true;
        refreshBuild();
    });

    document.getElementById('build-play').addEventListener('click', async () => {
        const draft = buildDraft();
        if (draft.strokes.length === 0) return setStatus('Click at least two stations first.', true);
        await animateLetter(draft, { name: 'build', bearing: map.getBearing() });
        refreshBuild();
    });

    document.getElementById('build-copy').addEventListener('click', async () => {
        const code = document.getElementById('build-code').value;
        if (!code) return setStatus('Click at least two stations first.', true);
        try {
            await navigator.clipboard.writeText(code);
        } catch {
            document.getElementById('build-code').select(); // fallback: select it so Cmd+C works
            return setStatus('Press Cmd/Ctrl + C to copy the selected text.');
        }
        setStatus(`Copied!\nReady to paste it inside ${city.name} alphabet`);
        setTravel(true);
    });

    document.getElementById('build-save').addEventListener('click', () => {
        const { strokes, lines } = buildDraft();
        if (strokes.length === 0) {
            return setStatus('Click at least two stations first.', true);
        }

        const key = document.getElementById('build-name').value.trim() || 'A';
        saveLetter(key, {
            bearing: Number(map.getBearing().toFixed(1)),
            strokes: strokes.map(stroke => [...stroke]),
            lines: strokes.map((stroke, s) => arrivalLines(stroke, lines[s]))
        });

        setStatus(`Saved "${key}"!`);
        build.strokes = [];
        build.lines = [];
        refreshBuild();
    });

    document.getElementById('build-name').addEventListener('input', refreshBuild);
}

document.addEventListener('keydown', event => {
    if (!build.active) return;

    if (event.target.matches('input, textarea, select, [contenteditable="true"]')) {
        return;
    }

    if (event.ctrlKey && event.key.toLowerCase() === 'z' && !event.shiftKey) {
        event.preventDefault();
        document.getElementById('build-undo').click();
    }
});


function updateBuildCode() {
    document.getElementById('build-code').value = buildCode();
}

map.on('rotate', () => {
    if (build.active && buildStrokesToDraw().length > 0) {
        updateBuildCode();
        setTravel(true);
    }
});


map.on('load', async () => {
    // const attributionButton = map.getContainer().querySelector('.maplibregl-ctrl-attrib-button');
    attributionButton?.click();

    rememberBasemapLayers();
    await initializeMap();
    buildPanel();
    setUpBuildMode();
    buildRouteKey();
    markTopRoute();
    setUpRouteClicks();

    // if build mode was on before switching cities, turn it back on (default to empty letter)
    if (sessionStorage.getItem('buildActive') === 'true') {
        setBuildMode(true);
    }
    sessionStorage.removeItem('buildActive');

    window.metro = { map, drawLetter, animateLetter, clearLetter, buildLetter, route_segments, stations, routes, build };
});
