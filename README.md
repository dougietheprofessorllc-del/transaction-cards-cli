# transaction-cards-cli

A command-line tool for reading, writing, and loading transaction cards. Cards are stored locally as JSON.

## Install

```bash
npm install
# optional: make the `transaction-cli` command available globally
npm link
```

## Usage

Run via npm script or node directly:

```bash
node src/index.js <command> [options]
# or, if linked:
transaction-cli <command> [options]
```

### Commands

| Command | Description |
| --- | --- |
| `add-card` | Create a new transaction card |
| `read-card <id>` | View details of a specific card |
| `list-cards` | List all cards (filter with `--category` / `--status`) |
| `update-card <id>` | Modify an existing card |
| `delete-card <id>` | Remove a card (`--force` to skip confirmation) |
| `load-cards <filepath>` | Import cards from a JSON file (skips duplicate IDs) |
| `save-cards [filepath]` | Export all cards to a JSON file |

### Examples

```bash
# Create a card
transaction-cli add-card -a 49.99 -d "Coffee subscription" -c Food -s completed

# List everything
transaction-cli list-cards

# Filter by status
transaction-cli list-cards -s pending

# Read a single card
transaction-cli read-card B15A945A

# Update a card
transaction-cli update-card B15A945A -s completed -a 59.99

# Delete without a prompt
transaction-cli delete-card B15A945A --force

# Export / import
transaction-cli save-cards backup.json
transaction-cli load-cards backup.json
```

### Card fields

- `id` — auto-generated 8-character identifier
- `amount` — positive number, stored with 2 decimals
- `date` — auto-set to the creation date (YYYY-MM-DD)
- `description` — free text
- `category` — free text
- `status` — one of `pending`, `completed`, `failed`, `cancelled`

## Data storage

Cards are persisted to `src/data/cards.json`, created automatically on first write.
