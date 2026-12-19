# Movements of the day

A screen that lists the movements of account `104020010` on `2026-11-16` and adds new ones, through the API of
`account-management-backend`. It is part 3 of the technical test.

## Requirements

- Node 22.22.2 or later (on the 24 line, from 24.15) and pnpm. That is what jsdom 31, where the tests run, supports.
  The exact range is in `engines` in `package.json`, and pnpm warns on install when it is not met. With nvm,
  `nvm use` picks the version in `.nvmrc`, the one the project was built with.
- The backend running on `http://localhost:3000`.

## Try it

1. Start the backend: in `account-management-backend`, run `pnpm install`, then `pnpm build && pnpm start`.
2. Open the day. The backend starts without days, and the screen does not open them:

   ```bash
   curl -X POST http://localhost:3000/v1/account-days \
     -H "Content-Type: application/json" \
     -d '{"accountNumber":"104020010","date":"2026-11-16","openingBalanceInCents":100000,"currency":"PEN"}'
   ```

3. In this project, run `pnpm install` and `pnpm dev`, and open the address Vite prints (usually
   `http://localhost:5173`).

Vite forwards every request that starts with `/v1` to `http://localhost:3000`, so the screen calls the API without any
CORS setup.

## Commands

| Command             | What it does                                  |
| ------------------- | --------------------------------------------- |
| `pnpm dev`          | Development server, with the proxy to the API |
| `pnpm test`         | Tests with Vitest and React Testing Library   |
| `pnpm build`        | Type check and production build               |
| `pnpm lint`         | Lint with Oxlint                              |
| `pnpm format`       | Format with Prettier                          |
| `pnpm format:check` | Check the format without changing files       |

## How it is organized

The code is organized by feature: `src/features/movements/` holds everything needed to list and add movements, from
the HTTP call to the UI. Inside, it is split into layers so that the logic works without React, and the visual
components come from `src/shared/ui/`, an in-house kit over shadcn/ui that can be replaced by another library without
touching the feature.

The full structure, the rules and the decisions are in [AGENTS.md](AGENTS.md).
