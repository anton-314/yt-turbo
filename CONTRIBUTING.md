# Contributing

Thank you for your interest in contributing to YT Turbo!

## Requirements

- [Node.js](https://nodejs.org/) 22+
- [pnpm](https://pnpm.io/) 10+
- Firefox (for manual testing)

## Setup

```bash
git clone https://github.com/your-username/yt-turbo.git
cd yt-turbo
pnpm install          # also runs `wxt prepare`, generating .wxt/
```

## Development

```bash
pnpm dev              # starts WXT dev server with HMR for Firefox
```

Load the extension in Firefox:
1. Open `about:debugging`
2. Click **This Firefox** → **Load Temporary Add-on…**
3. Select `dist/manifest.json` (or use the WXT dev server URL)

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start dev server (Firefox, HMR) |
| `pnpm build` | Production build for Firefox |
| `pnpm zip` | Create a signed-ready `.zip` |
| `pnpm typecheck` | TypeScript type check |
| `pnpm lint` | Biome lint + format check |
| `pnpm lint:fix` | Auto-fix lint issues |
| `pnpm test` | Run unit tests |
| `pnpm test:coverage` | Run tests with coverage report |

## Code style

This project uses [Biome](https://biomejs.dev/) for formatting and linting.  
Run `pnpm lint:fix` before committing to auto-fix issues.

Key conventions:
- **No comments** unless the *why* is non-obvious
- **No default exports** in library files (only in WXT entrypoints)
- Shadow DOM for all injected UI — never touch YouTube's styles
- Fire-and-forget async with `void` is acceptable for storage writes in event handlers

## Testing

Unit tests live in `tests/` and mirror the `src/` structure.  
Every public function in `src/lib/` should have test coverage.  
Run `pnpm test:coverage` to see the coverage report.

## Pull requests

- Keep PRs focused — one logical change per PR
- Run the full `pnpm typecheck && pnpm lint && pnpm test` chain locally before opening
- Fill out the PR template
- Manual testing in Firefox is required for UI changes

## License

By contributing, you agree that your contributions will be licensed under the [GPL-3.0](LICENSE).
