import fs from 'node:fs';
import path from 'node:path';
import { getEntry } from 'astro:content';

/** Everything from src/content/portfolio.yaml. */
export async function getPortfolio() {
  const entry = await getEntry('portfolio', 'main');
  if (!entry) throw new Error('src/content/portfolio.yaml is missing or empty.');
  return entry.data;
}

/** True when public/resume.pdf exists, so the Résumé button only appears once it's added. */
export const hasResume = fs.existsSync(path.join(process.cwd(), 'public', 'resume.pdf'));
