import readline from 'readline';
import { loadCardsFromFile, saveCardsToFile } from '../storage.js';
import { printSuccess, printError, printWarning } from '../utils/formatter.js';

function confirm(question) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  return new Promise(resolve => {
    rl.question(question, answer => {
      rl.close();
      resolve(answer.trim().toLowerCase() === 'y' || answer.trim().toLowerCase() === 'yes');
    });
  });
}

export async function deleteCard(id, options) {
  const cards = loadCardsFromFile();
  const index = cards.findIndex(c => c.id === id.toUpperCase());

  if (index === -1) {
    printError(`No transaction card found with ID: ${id}`);
    process.exit(1);
  }

  if (!options.force) {
    const confirmed = await confirm(`Are you sure you want to delete card ${id.toUpperCase()}? (y/N) `);
    if (!confirmed) {
      printWarning('Deletion cancelled.');
      return;
    }
  }

  cards.splice(index, 1);

  if (saveCardsToFile(cards)) {
    printSuccess(`Transaction card ${id.toUpperCase()} deleted successfully!`);
  } else {
    printError('Failed to delete transaction card.');
    process.exit(1);
  }
}
