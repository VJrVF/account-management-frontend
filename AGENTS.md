# AGENTS.md

The screen for one day of a bank account: it lists the movements of account `104020010` on `2026-11-16` and adds new
ones, through the API of `account-management-backend`. It is small on purpose: one view, one feature and two use cases.

**Stack:** React, TypeScript and Vite · shadcn/ui · TanStack Query for server state · Vitest and React Testing
Library · pnpm.

## Structure

```
src/
├─ app/
│  ├─ providers/
│  │  └─ QueryProvider.tsx           TanStack Query's QueryClient
│  ├─ config.ts                      the day to show: 104020010 · 2026-11-16 · PEN
│  ├─ App.tsx
│  └─ main.tsx
├─ features/
│  └─ movements/
│     ├─ domain/
│     │  └─ movement.ts              Movement, NewMovement, MovementKind and the reference to the day
│     ├─ application/
│     │  ├─ ports/
│     │  │  └─ movements-repository.ts     what the feature needs from the API
│     │  └─ use-cases/
│     │     ├─ list-movements.ts
│     │     └─ add-movement.ts
│     ├─ infrastructure/
│     │  └─ http-movements-repository.ts   the port over HTTP: routes and DTO → domain
│     ├─ presentation/
│     │  ├─ view-models/             plain TS: state of the list and of the form, its validation, how sending shows
│     │  ├─ formatters/              plain TS: soles ⇄ cents and the names of the kinds of movement
│     │  ├─ hooks/                   React and TanStack Query: thin adapters
│     │  ├─ components/              only display: MovementsTable, MovementForm
│     │  ├─ containers/              hold state: MovementsList, AddMovement
│     │  └─ MovementsScreen.tsx      joins the two containers
│     ├─ dependencies.ts             builds the HTTP repository and the use cases
│     └─ index.ts                    what app/ may use: MovementsScreen
└─ shared/
   ├─ api/                           HTTP client (fetch to /v1) and ApiError
   └─ ui/                            UI kit: Alert, Button, ChoiceField, DataTable, EmptyState, Loading,
                                     PageHeader, Section, TextField
      └─ shadcn/                     what shadcn/ui generates; only the kit imports it
```

Outward, the code is organized by feature: `features/movements/` holds everything needed to list and add movements,
from the HTTP call to the UI, and it can be read, changed or deleted without touching another folder. A feature never
imports another; what they share goes to `shared/`. Inward, the feature is split into layers, because that is what keeps
the logic out of React.

## What depends on what

- `domain/` imports nothing, and `application/` imports only `domain/`.
- The adapters sit on both sides of `application/`. `infrastructure/` is the outbound one: it implements the ports of
  `application/` with `shared/api/`, and only `dependencies.ts` knows it. `presentation/` is the inbound one: the UI
  calls the use cases through `hooks/`. The hooks never see HTTP, so they do not belong in `infrastructure/`; there,
  the two folders would import each other, since the hooks return what `view-models/` builds and the containers use
  them.
- `dependencies.ts` sits at the root of the feature, outside the layers, because it is the only file that imports
  `application/`, `infrastructure/` and `shared/api/` at once.
- In `presentation/`, `view-models/` and `formatters/` are plain TypeScript: they import neither React, TanStack Query
  nor the UI, and they are tested without rendering.
- `hooks/` is the only place in the feature that uses TanStack Query and calls the use cases, which it takes from
  `dependencies.ts`; the query keys live there too. Each hook is a thin adapter: `use-movements` hands the use case to
  `useQuery` and returns the state that `view-models/` builds; `use-add-movement` uses `useMutation` and invalidates the
  list; `use-movement-form` keeps the form with `useReducer` over the reducer from `view-models/`. If a hook starts to
  decide something, that decision moves to `view-models/`.
- `components/` receive their data and callbacks through props; from `view-models/` and `formatters/` they take only
  types and fixed lists. `containers/` use the hooks and choose which component to show.
- Features and `app/` take the UI only from `@/shared/ui`. Only the adapters in `shared/ui/` import
  `shared/ui/shadcn/` or `radix-ui`.
- `app/` uses only the `index.ts` of the feature.

If TanStack Query were replaced, `hooks/` and `app/providers/` would change, and nothing else. If shadcn/ui were
replaced by another library, such as Material UI, the adapters in `shared/ui/` would be rewritten and
`shared/ui/shadcn/` deleted along with its theme in `app/index.css`; the features would not change.

## Decisions

- **The API is the source of truth.** The day and its movements live only in the TanStack Query cache. After a movement
  is added, the query is invalidated and read again, instead of the list being patched by hand. Nothing is stored in the
  browser, and there is no global store because there is no client state to share.
- **HTTP behind a port.** The feature declares in `application/ports/` what it needs (to list and add the movements of
  a day), and `infrastructure/` provides it with `fetch` to `/v1` (the Vite proxy points to `http://localhost:3000`). An
  API error, `{ error: { code, message, details } }`, reaches the screen as an `ApiError` with its message; when the
  server does not answer, with a generic message. In tests, the HTTP repository is replaced by an in-memory one.
- **Money.** The user types and reads soles, and the API takes whole cents. The conversion lives in
  `presentation/formatters/money.ts` and works on the text, never through floating-point numbers: `0.29 * 100` is not
  `29`.
- **Decoupled UI.** The kit in `shared/ui/` speaks the language of the screen: a notice has a tone (`neutral` or
  `error`), a field has its error and a choice has its options. Each adapter translates that to shadcn/ui and exposes
  only what the screen uses: a new variant is added to the contract and to its translation. What shadcn generates in
  `shared/ui/shadcn/` is not edited by hand: whatever needs to change goes in the adapter. In the features, Tailwind is
  for laying out the screen (grids, spacing) and for plain text; anything with behavior or visual identity comes from
  the kit.
- **Components.** Those in `components/` and `shared/ui/` can be reused because they do not know where the data comes
  from.
- **Explicit states.** `view-models/` models the list (loading, error, empty or with movements) and the form
  (submitting or with the API error); the containers only choose what to show for each state.

## Out of scope

Opening or closing days (the day is opened with `curl`, see `README.md`), choosing another account or date, showing
balances, and editing or deleting movements. What was not asked for is not added.

## Working

Commits are made by the developer, with Conventional Commits: an agent does not commit, and when a step is ready it
suggests the message. A change is ready when `pnpm build` and `pnpm test` pass.

What a user reads is in Spanish; code, comments, names, this file and the README are in English.

Tests live in `tests/unit/`, at the same path as the file they test in `src/`, and import it through `@/`; the setup of
Vitest is `tests/setup.ts`. `view-models/`, `formatters/` and the HTTP repository (with a mocked `fetch`) are tested
without rendering, in the `node` environment of Vitest, which is the default. The containers and the screen are tested
with React Testing Library: each of those files starts with `// @vitest-environment jsdom` and replaces
`dependencies.ts` with use cases over an in-memory repository.

Commands: `pnpm install` · `pnpm dev` · `pnpm build` · `pnpm test` · `pnpm lint` · `pnpm format`.

The format is Prettier's (`.prettierrc.json`), not a style to keep by hand: run `pnpm format` after changing files.
Oxlint checks the code, not its format. `src/shared/ui/shadcn/` is left as the shadcn CLI writes it, for both.
