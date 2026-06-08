import { loadCardsFromFile, exportCardsToFile } from '../storage.js';
import { printSuccess, printError, printWarning } from '../utils/formatter.js';

export function saveCards(filepath) {
  const cards = loadCardsFromFile();

  if (cards.length === 0) {
    printWarning('No transaction cards to export.');
    return;
  }

  const target = filepath || `transactions-${new Date().toISOString().split('T')[0]}.json`;
  const result = exportCardsToFile(cards, target);

  if (result) {
    printSuccess(`Exported ${cards.length} transaction card(s) to ${result}.`);
  } else {
    printError('Failed to export transaction cards.');
    process.exit(1);
  }
}
