import { loadCardsFromFile } from '../storage.js';
import { printCardsTable, printInfo } from '../utils/formatter.js';

export function listCards(options) {
  let cards = loadCardsFromFile();

  if (options.category) {
    cards = cards.filter(
      c => c.category.toLowerCase() === options.category.toLowerCase()
    );
  }

  if (options.status) {
    cards = cards.filter(
      c => c.status.toLowerCase() === options.status.toLowerCase()
    );
  }

  printCardsTable(cards);

  if (cards.length > 0) {
    const total = cards.reduce((sum, c) => sum + parseFloat(c.amount), 0);
    printInfo(`Showing ${cards.length} card(s) — Total: $${total.toFixed(2)}`);
  }
}
