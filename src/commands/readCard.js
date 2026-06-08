import { loadCardsFromFile } from '../storage.js';
import { printError, printCard } from '../utils/formatter.js';

export function readCard(id) {
  const cards = loadCardsFromFile();
  const card = cards.find(c => c.id === id.toUpperCase());

  if (!card) {
    printError(`No transaction card found with ID: ${id}`);
    process.exit(1);
  }

  printCard(card);
}
