import { readFileSync } from 'node:fs';

const entry = new URL(import.meta.resolve('yocto-queue'));
const lines = readFileSync(entry, 'utf8').split('\n');
for (const [index, line] of lines.entries()) {
  if (line.startsWith('export class QueueItem')) {
    console.log(`index.js:${index + 1}  ${line}`);
  }
}

const { QueueItem } = await import('yocto-queue');
console.log('Import succeeded:', new QueueItem(42));
