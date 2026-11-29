import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import './style.css';

const decide_city = 2;


const map = new maplibregl.Map({
    container: 'map',
    style: 'https://tiles.openfreemap.org/styles/dark', //TODO change style
    // center: [-71.08, 42.35], //boston TODO change center coordinate
    center: [2.236962, 48.891964], //paris TODO change center coordinate
    // center: [139.739993, 35.638715], //tokyo TODO change center coordinate
    zoom: 10 //TODO change value
    }
);

map.addControl(new maplibregl.NavigationControl());

// load JSON data
async function loadRoute(folder, filename) {
    const response = await fetch(`/${folder}/${filename}`);
    if (!response.ok) {
        throw new Error(`Could not load ${filename}`);
    }

    return await response.json();
}

// draw route
async function drawRoute(route_coordinates, route_name, route_color) {
    map.addSource(`${route_name}`, {
        type: 'geojson',
        data: {
            type: 'Feature',
            geometry: {
                type: 'MultiLineString',
                coordinates: route_coordinates
            },
            properties: {
                name: `MBTA ${route_name}`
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
            'line-width': 3,
            'line-opacity': 1
        }
    });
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
    let routes = [];
    let folder = '';

    if (decide_city === 1) {
        // MBTA // onestop_id: 'o-drt-mbta'
        routes = [
            { id: 'Red', onestop_id: 'r-drt2-redline', color: '', stops: new Set()},
            { id: 'Orange', onestop_id: 'r-drt2-orangeline', color: '', stops: new Set()},
            { id: 'Blue', onestop_id: 'r-drt3p-blueline', color: '', stops: new Set()},
            { id: 'Mattapan', onestop_id: 'r-drt2q-mattapanline', color: '', stops: new Set()},
            { id: 'Green-B', onestop_id: 'r-drt2-b', color: '', stops: new Set()},
            { id: 'Green-C', onestop_id: 'r-drt2-c', color: '', stops: new Set()},
            { id: 'Green-D', onestop_id: 'r-drt2-d', color: '', stops: new Set()},
            { id: 'Green-E', onestop_id: 'r-drt2-e', color: '', stops: new Set()},
        ];
        folder = 'boston_data';
    } else if (decide_city === 2) {
        // RATP // onestop_id: 'o-u09-ratp'
        routes = [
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
        ];
        folder = 'paris_data';
    } else {
        // Toei // onestop_id: 'o-xn77-東京都交通局'
        // Tokyo Metro // onestop_id: 'o-xn77-東京メトロ'
        routes = [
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
        ];
        folder = 'tokyo_data';
    }

    const all_routes = await loadRoute(folder, 'routes.json');

    const route_segments = new Map(); // {from, {to, [{line_id, cooridnates},...]}} 
    // ^ segments include coordinates for stations at start and end

    const stations = new Map();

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
        const route_data = await loadRoute(folder,`${lowercase_id}.json`);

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


map.on('load', () => {
    initializeMap();
});
