// Writes, for every question: its recording, the speaker quotes from its explanation, and its answer.
// Usage (from the project root): node tools/timestamps/extract_keys.mjs keys.json
import { writeFileSync } from 'node:fs';
import { createServer } from 'vite';

const out = process.argv[2] ?? 'keys.json';
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'silent' });
try {
  const { lessons } = await server.ssrLoadModule('/src/content/index.ts');
  const result = {};
  for (const lesson of lessons) {
    result[lesson.id] = [];
    for (const activity of lesson.activities) {
      const pairs = activity.groups.filter((g) => g.kind === 'multi').map((g) => g.numbers);
      for (const [n, key] of Object.entries(activity.answers)) {
        const pair = pairs.find((p) => p.includes(Number(n)));
        result[lesson.id].push({
          n: Number(n),
          audio: activity.audio.split('/').pop(),
          quotes: [...key.explanation.matchAll(/“([^”]+)”/g)].map((m) => m[1]),
          answer: key.accept[0],
          multiIndex: pair ? pair.indexOf(Number(n)) : -1,
        });
      }
    }
  }
  writeFileSync(out, JSON.stringify(result, null, 1));
  console.log(`Wrote ${out} for ${Object.keys(result).length} lessons.`);
} finally {
  await server.close();
}
