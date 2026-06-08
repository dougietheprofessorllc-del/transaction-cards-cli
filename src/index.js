#!/usr/bin/env node

import { Command } from 'commander';
import { addCard } from './commands/addCard.js';
import { readCard } from './commands/readCard.js';
import { listCards } from './commands/listCards.js';
import { updateCard } from './commands/updateCard.js';
import { deleteCard } from './commands/deleteCard.js';
import { loadCards } from './commands/loadCards.js';
import { saveCards } from './commands/saveCards.js';

const program = new Command();

program
  .name('transaction-cli')
  .description('A CLI tool for managing transaction cards')
  .version('1.0.0');

// Add command
program
  .command('add-card')
  .description('Create a new transaction card')
  .requiredOption('-a, --amount <amount>', 'Transaction amount')
  .requiredOption('-d, --description <description>', 'Transaction description')
  .requiredOption('-c, --category <category>', 'Transaction category')
  .option('-s, --status <status>', 'Transaction status', 'pending')
  .action(addCard);

// Read command
program
  .command('read-card <id>')
  .description('View details of a specific transaction card')
  .action(readCard);

// List command
program
  .command('list-cards')
  .description('List all transaction cards')
  .option('-c, --category <category>', 'Filter by category')
  .option('-s, --status <status>', 'Filter by status')
  .action(listCards);

// Update command
program
  .command('update-card <id>')
  .description('Modify a transaction card')
  .option('-a, --amount <amount>', 'Update amount')
  .option('-d, --description <description>', 'Update description')
  .option('-c, --category <category>', 'Update category')
  .option('-s, --status <status>', 'Update status')
  .action(updateCard);

// Delete command
program
  .command('delete-card <id>')
  .description('Remove a transaction card')
  .option('-f, --force', 'Skip confirmation')
  .action(deleteCard);

// Load command
program
  .command('load-cards <filepath>')
  .description('Load transaction cards from a JSON file')
  .action(loadCards);

// Save command
program
  .command('save-cards [filepath]')
  .description('Export transaction cards to a JSON file')
  .action(saveCards);

program.parse(process.argv);

if (!process.argv.slice(2).length) {
  program.outputHelp();
}
