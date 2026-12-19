# Contributing

Thanks for helping improve this starter.

## Setup

```bash
npm install
npm test
npm run typecheck
npm run build
```

All three must pass before a pull request.

## Guidelines

- Keep both dictionaries in sync: add every new string to Bangla and
  English in `lib/i18n/dictionaries.ts`. TypeScript enforces the shape.
- Prefer platform APIs (`Intl`, Next.js metadata) over new dependencies.
  If a dependency is truly needed, explain why in the pull request.
- Formatting helpers belong in `lib/i18n/format.ts` with a unit test,
  including at least one Bangla-digit example.
- Keep the UI accessible: semantic HTML, visible focus, labels on
  interactive elements, and no colour-only meaning.
- Do not commit `.env` files, build output, or `node_modules`.

## Reporting issues

Include the URL and locale (`/bn/...` or `/en/...`), what you expected,
what happened, and your Node.js version.
