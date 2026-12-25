// Data daratan Natural Earth 110m (domain publik) -> vendor/land.js
import { readFileSync, writeFileSync } from 'node:fs';
import { feature } from 'topojson-client';
const topo = JSON.parse(readFileSync('node_modules/world-atlas/land-110m.json'));
const fc = feature(topo, topo.objects.land);
const polys = fc.features.flatMap(f => f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates);
const rings = polys.flat().map(r => r.flatMap(([a, b]) => [+a.toFixed(1), +b.toFixed(1)]));
writeFileSync('vendor/land.js', '// Daratan Bumi, Natural Earth 110m (domain publik). Tiap baris: lon,lat,lon,lat,...\nvar LAND=[\n' + rings.map(r => JSON.stringify(r)).join(',\n') + '\n];\n');
