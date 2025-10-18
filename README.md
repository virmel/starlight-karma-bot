# Starlight Karma Bot

A Discord bot for tracking karma points, built with Bun.

## Requirements

- [Bun](https://bun.sh/) v1.0 or higher
- [mise](https://mise.jdx.dev/) (recommended for tool version management)
- Discord Bot Token
- Discord Application ID

## Setup

1. Install dependencies:

```bash
bun install
```

2. Create a `.env` file with the following variables:

```env
VERSION=1.0.0
ENVIRONMENT=dev
GIT_SHA=local
SENTRY_DSN=
PORT=8000
DISCORD_TOKEN=your_discord_token_here
APPLICATION_ID=your_application_id_here
DATA_DIR=./data
```

3. Create the data directory:

```bash
mkdir -p ./data
```

## Development

Using mise (recommended):

```bash
# Run all checks
mise run check

# Type check
mise run typecheck

# Lint
mise run lint

# Format check
mise run format
```

Using npm scripts:

```bash
# Type check
bun run typecheck

# Lint
bun run lint

# Format check
bun run format

# Auto-format
bun run prettier
```

## Running

Start the bot:

```bash
bun start
```

Run health check:

```bash
bun run health
```

## Features

- Give karma to users with `/karma give @user [reason]`
- View karma leaderboard with `/karma leaderboard`
- Check karma history with `/karma history @user`
- Persistent SQLite database
- Static file serving from data directory
- Health check endpoint at `/ping`

## Tech Stack

- **Runtime:** Bun
- **Discord:** discord.js v14
- **Database:** TypeORM with better-sqlite3
- **Monitoring:** Sentry
- **Linting:** ESLint with strict TypeScript rules
- **Formatting:** Prettier
- **CI/CD:** GitHub Actions with Docker builds
- **Container Registry:** GitHub Container Registry (GHCR)
