# Tusky Migration

A simple tool to backup all your files from [Tusky](https://tusky.io) vaults to your local filesystem.

## Features

- Downloads all files from all vaults in your Tusky account
- Supports encrypted vaults with password-based decryption
- Organizes files into folders by vault name

## Prerequisites

- [Bun](https://bun.sh) runtime
- Tusky API key

## Setup

1. Install dependencies:
   ```bash
   bun install
   ```

2. Copy the example environment file and configure it:
   ```bash
   cp example.env .env
   ```

3. Edit `.env` with your credentials:
   - `API_KEY` - Your Tusky API key
   - `VAULT_PASSWORD` - (Optional) Password for encrypted vaults

## Usage

```bash
bun run index.ts
```

Files will be downloaded to the `./tusky-backup` directory, organized by vault name.
