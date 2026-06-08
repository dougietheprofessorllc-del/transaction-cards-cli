import chalk from 'chalk';
import { table } from 'table';

export function printSuccess(message) {
  console.log(chalk.green('✓ ' + message));
}

export function printError(message) {
  console.error(chalk.red('✗ ' + message));
}

export function printInfo(message) {
  console.log(chalk.blue('ℹ ' + message));
}

export function printWarning(message) {
  console.log(chalk.yellow('⚠ ' + message));
}

export function getStatusColor(status) {
  switch ((status || '').toLowerCase()) {
    case 'completed':
      return chalk.green;
    case 'pending':
      return chalk.yellow;
    case 'failed':
      return chalk.red;
    case 'cancelled':
      return chalk.gray;
    default:
      return chalk.white;
  }
}

export function printCard(card) {
  console.log(chalk.cyan('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━'));
  console.log(chalk.bold('Transaction Card Details'));
  console.log(chalk.cyan('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━'));
  console.log(`${chalk.bold('ID:')} ${card.id}`);
  console.log(`${chalk.bold('Amount:')} $${parseFloat(card.amount).toFixed(2)}`);
  console.log(`${chalk.bold('Date:')} ${card.date}`);
  console.log(`${chalk.bold('Description:')} ${card.description}`);
  console.log(`${chalk.bold('Category:')} ${card.category}`);
  console.log(`${chalk.bold('Status:')} ${getStatusColor(card.status)(card.status)}`);
  console.log(chalk.cyan('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n'));
}

export function printCardsTable(cards) {
  if (cards.length === 0) {
    printWarning('No transaction cards found.');
    return;
  }

  const data = [
    [chalk.bold('ID'), chalk.bold('Amount'), chalk.bold('Date'), chalk.bold('Description'), chalk.bold('Category'), chalk.bold('Status')],
    ...cards.map(card => [
      card.id,
      `$${parseFloat(card.amount).toFixed(2)}`,
      card.date,
      card.description.length > 20 ? card.description.substring(0, 20) + '...' : card.description,
      card.category,
      getStatusColor(card.status)(card.status)
    ])
  ];

  console.log();
  console.log(table(data, {
    border: {
      topBody: '─',
      topJoin: '┬',
      topLeft: '┌',
      topRight: '┐',
      bottomBody: '─',
      bottomJoin: '┴',
      bottomLeft: '└',
      bottomRight: '┘',
      bodyLeft: '│',
      bodyRight: '│',
      bodyJoin: '│',
      joinBody: '─',
      joinLeft: '├',
      joinRight: '┤',
      joinJoin: '┼'
    }
  }));
}
