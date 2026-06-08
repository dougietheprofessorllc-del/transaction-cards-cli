import { loadCardsFromFile, saveCardsToFile } from '../storage.js';
import { generateTransactionId, getCurrentDate, validateAmount, validateStatus } from '../utils/helpers.js';
import { printSuccess, printError, printCard } from '../utils/formatter.js';

export function addCard(options) {
  const { amount, description, category, status } = options;

  if (!validateAmount(amount)) {
    printError('Invalid amount. Amount must be a positive number.');
    process.exit(1);
  }

  if (status && !validateStatus(status)) {
    printError('Invalid status. Must be one of: pending, completed, failed, cancelled.');
    process.exit(1);
  }

  const cards = loadCardsFromFile();

  const card = {
    id: generateTransactionId(),
    amount: parseFloat(amount).toFixed(2),
    date: getCurrentDate(),
    description,
    category,
    status: (status || 'pending').toLowerCase()
  };

  cards.push(card);

  if (saveCardsToFile(cards)) {
    printSuccess('Transaction card created successfully!');
    printCard(card);
  } else {
    printError('Failed to save transaction card.');
    process.exit(1);
  }
}
