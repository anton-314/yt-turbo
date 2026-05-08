# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Speed control overlay injected into the YouTube player (Shadow DOM, no style conflicts)
- Keyboard shortcuts: `>` speed up, `<` slow down, `r` reset to 1×
- Speed range 0.1× – 16× in configurable steps (default 0.25×)
- Persistent speed memory across page navigations (opt-out available)
- Full SPA navigation support via `yt-navigate-finish` event
