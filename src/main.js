import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import './style.css';

const map = new maplibregl.Map({
    container: 'map',
    style: 'https://tiles.openfreemap.org/styles/positron', //TODO change style
    center: [-71.08, 42.35], //TODO change center coordinate
    zoom: 11 //TODO change value
    }
);

map.addControl(new maplibregl.NavigationControl());

// load JSON data
async function loadRoute(filename) {
    const response = await fetch(`/data/${filename}`);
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
            'line-width': 5,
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
            'circle-radius': ['case', ['>', ['get', 'line_count'], 1], 7, 5],
            'circle-color': '#ffffff',
            'circle-stroke-width': 2
        }
    });

    // optional labels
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
    const all_routes = await loadRoute('routes.json');

    const routes = [
        { id: 'Red', onestop_id: 'r-drt2-redline', color: '', stops: new Set()},
        { id: 'Orange', onestop_id: 'r-drt2-orangeline', color: '', stops: new Set()},
        { id: 'Blue', onestop_id: 'r-drt3p-blueline', color: '', stops: new Set()},
        { id: 'Mattapan', onestop_id: 'r-drt2q-mattapanline', color: '', stops: new Set()},
        // { id: 'Green-B', onestop_id: 'r-drt2-b', color: '', stops: new Set()},
        // { id: 'Green-C', onestop_id: 'r-drt2-c', color: '', stops: new Set()},
        // { id: 'Green-D', onestop_id: 'r-drt2-d', color: '', stops: new Set()},
        // { id: 'Green-E', onestop_id: 'r-drt2-e', color: '', stops: new Set()},
    ];

    const route_segments = new Map(); // {from, {to, [{line_id, cooridnates},...]}} 
    // ^ segments include coordinates for stations at start and end

    const stations = new Map();

    // save hex color per line/route
    for (const route of routes)  {
        const found_route = all_routes.routes.find(
            a_route => a_route.route_id === route.id
        );

        route.color = found_route ? found_route.route_color : 'FFFFFF';
    }

    // draw all routes
    for (const route of routes)  {
        const lowercase_id = route.id.toLowerCase();
        const route_data = await loadRoute(`${lowercase_id}.json`);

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
