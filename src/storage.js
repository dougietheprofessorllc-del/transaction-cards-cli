import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, '..', 'data', 'cards.json');
const DATA_DIR = path.join(__dirname, '..', 'data');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

export function loadCardsFromFile() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, 'utf-8');
      return JSON.parse(data);
    }
    return [];
  } catch (error) {
    console.error('Error loading cards:', error.message);
    return [];
  }
}

export function saveCardsToFile(cards) {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(cards, null, 2), 'utf-8');
    return true;
  } catch (error) {
    console.error('Error saving cards:', error.message);
    return false;
  }
}

export function exportCardsToFile(cards, filepath) {
  try {
    const absolutePath = path.resolve(filepath);
    fs.writeFileSync(absolutePath, JSON.stringify(cards, null, 2), 'utf-8');
    return absolutePath;
  } catch (error) {
    console.error('Error exporting cards:', error.message);
    return null;
  }
}

export function importCardsFromFile(filepath) {
  try {
    const absolutePath = path.resolve(filepath);
    if (!fs.existsSync(absolutePath)) {
      throw new Error(`File not found: ${absolutePath}`);
    }
    const data = fs.readFileSync(absolutePath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error importing cards:', error.message);
    return null;
  }
}

export function getDefaultDataFile() {
  return DATA_FILE;
}
