import { readFileSync, writeFileSync } from 'node:fs';
import { Resvg } from '@resvg/resvg-js';
const svg = readFileSync(new URL('../public/share-card.svg', import.meta.url));
writeFileSync(new URL('../public/share-card.png', import.meta.url), new Resvg(svg).render().asPng());
