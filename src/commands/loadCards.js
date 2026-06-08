import { importCardsFromFile, loadCardsFromFile, saveCardsToFile } from '../storage.js';
import { printSuccess, printError, printInfo } from '../utils/formatter.js';

export function loadCards(filepath) {
  const imported = importCardsFromFile(filepath);

  if (imported === null) {
    printError('Failed to load transaction cards from file.');
    process.exit(1);
  }

  if (!Array.isArray(imported)) {
    printError('Invalid file format. Expected an array of transaction cards.');
    process.exit(1);
  }

  const existing = loadCardsFromFile();
  const existingIds = new Set(existing.map(c => c.id));

  let added = 0;
  let skipped = 0;

  for (const card of imported) {
    if (card.id && existingIds.has(card.id)) {
      skipped++;
      continue;
    }
    existing.push(card);
    if (card.id) existingIds.add(card.id);
    added++;
  }

  if (saveCardsToFile(existing)) {
    printSuccess(`Loaded ${added} transaction card(s) from ${filepath}.`);
    if (skipped > 0) {
      printInfo(`Skipped ${skipped} duplicate card(s).`);
    }
  } else {
    printError('Failed to save loaded transaction cards.');
    process.exit(1);
  }
}
