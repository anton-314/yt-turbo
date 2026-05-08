# YT Turbo

A free and open-source Firefox extension that removes the 2× playback speed limit on YouTube.

Control video speed from **0.1×** to **16×** in precise steps — no account, no tracking, no nonsense.

## Features

- **Keyboard shortcuts** — `>` speed up, `<` slow down, `r` reset
- **On-player overlay** — unobtrusive speed badge with click controls
- **Remembers your speed** across navigations (can be disabled)
- **Shadow DOM isolation** — zero style conflicts with YouTube's own UI
- **No external requests** — the extension never phones home

## Installation

> Releases will be published to [Firefox Add-ons (AMO)](https://addons.mozilla.org/).  
> Until the first release, load it temporarily via the [dev setup](#development).

## Keyboard shortcuts

| Key | Action |
|-----|--------|
| `>` (Shift + .) | Increase speed by 0.25× |
| `<` (Shift + ,) | Decrease speed by 0.25× |
| `r` | Reset to 1× |

Shortcuts are ignored while typing in any input field.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for the full setup guide.

```bash
pnpm install
pnpm dev       # Firefox with hot-reload
```

## License

[GNU General Public License v3.0](LICENSE) — free to use, study, modify, and distribute.
