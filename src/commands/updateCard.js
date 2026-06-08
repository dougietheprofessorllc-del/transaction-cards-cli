import { loadCardsFromFile, saveCardsToFile } from '../storage.js';
import { validateAmount, validateStatus } from '../utils/helpers.js';
import { printSuccess, printError, printCard } from '../utils/formatter.js';

export function updateCard(id, options) {
  const cards = loadCardsFromFile();
  const index = cards.findIndex(c => c.id === id.toUpperCase());

  if (index === -1) {
    printError(`No transaction card found with ID: ${id}`);
    process.exit(1);
  }

  const { amount, description, category, status } = options;

  if (amount !== undefined) {
    if (!validateAmount(amount)) {
      printError('Invalid amount. Amount must be a positive number.');
      process.exit(1);
    }
    cards[index].amount = parseFloat(amount).toFixed(2);
  }

  if (description !== undefined) {
    cards[index].description = description;
  }

  if (category !== undefined) {
    cards[index].category = category;
  }

  if (status !== undefined) {
    if (!validateStatus(status)) {
      printError('Invalid status. Must be one of: pending, completed, failed, cancelled.');
      process.exit(1);
    }
    cards[index].status = status.toLowerCase();
  }

  if (saveCardsToFile(cards)) {
    printSuccess('Transaction card updated successfully!');
    printCard(cards[index]);
  } else {
    printError('Failed to update transaction card.');
    process.exit(1);
  }
}
