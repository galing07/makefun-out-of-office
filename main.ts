// Polite opening, snapped ending.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const reply = "Thank you for your message. After 10,000 prompts, I am out of office, out of patience, and out of ways to say 'as an AI' politely.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${reply}\n`, 'utf8');
