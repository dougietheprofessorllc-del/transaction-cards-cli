import { v4 as uuidv4 } from 'uuid';

export function generateTransactionId() {
  return uuidv4().substring(0, 8).toUpperCase();
}

export function getCurrentDate() {
  return new Date().toISOString().split('T')[0];
}

export function formatCurrency(amount) {
  return `$${parseFloat(amount).toFixed(2)}`;
}

export function validateAmount(amount) {
  const num = parseFloat(amount);
  return !isNaN(num) && num > 0;
}

export function validateStatus(status) {
  const validStatuses = ['pending', 'completed', 'failed', 'cancelled'];
  return validStatuses.includes(status.toLowerCase());
}
