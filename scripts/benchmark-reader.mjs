import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { performance } from 'node:perf_hooks';
import { detectSave } from '../js/saves/index.js';
import { syntheticSave } from '../tests/fixtures/soulsilver.cjs';
import { save as leafGreenSave } from '../tests/fixtures/gen3.cjs';

const platinumBytes = new Uint8Array(readFileSync(new URL('../tests/fixtures/gen4/platinum/middle.sav', import.meta.url)));
const soulSilver = syntheticSave();
soulSilver.bytes[0x7e] = 0x85;
soulSilver.bytes[0x83] = 0x81;
soulSilver.bytes[0x81] |= 2;
soulSilver.bytes[0x12b8 + 4 + 3] = 1;
soulSilver.bytes[0x12b8 + 4 + 64 + 3] = 1;
soulSilver.sealBlock(0, 0xF628);
const leafGreen = leafGreenSave();

const cases = [
  { name: 'SoulSilver synthetic save', run: () => detectSave(soulSilver.bytes.buffer) },
  { name: 'Platinum committed fixture', run: () => detectSave(platinumBytes) },
  { name: 'LeafGreen synthetic save', run: () => detectSave(leafGreen, { gameId: 'leafgreen' }) },
];

function percentile(sorted, fraction) {
  return sorted[Math.min(sorted.length - 1, Math.ceil(sorted.length * fraction) - 1)];
}

const results = [];
for (const item of cases) {
  for (let i = 0; i < 5; i++) {
    const warm = item.run();
    if (!warm.valid) throw new Error(`${item.name} benchmark fixture failed validation: ${warm.reason}`);
  }
  const samples = [];
  for (let i = 0; i < 40; i++) {
    const start = performance.now();
    const result = item.run();
    samples.push(performance.now() - start);
    if (!result.valid) throw new Error(`${item.name} benchmark fixture failed validation: ${result.reason}`);
  }
  samples.sort((a, b) => a - b);
  results.push({
    name: item.name,
    iterations: samples.length,
    medianMs: Number(percentile(samples, 0.5).toFixed(3)),
    p95Ms: Number(percentile(samples, 0.95).toFixed(3)),
    maxMs: Number(samples.at(-1).toFixed(3)),
  });
}

const report = {
  generatedAt: new Date().toISOString(),
  node: process.version,
  platform: process.platform,
  architecture: process.arch,
  note: 'CI diagnostic baseline only; timings vary by runner and are not release thresholds.',
  results,
};
const output = resolve('work/performance/reader-benchmark.json');
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, JSON.stringify(report, null, 2) + '\\n');
process.stdout.write(JSON.stringify(report, null, 2) + '\\n');
