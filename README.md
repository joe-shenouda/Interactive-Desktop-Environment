# CyberOS — Interactive Desktop Environment

**Windows desktop app:** download the desktop build from the [latest release](https://github.com/joe-shenouda/Interactive-Desktop-Environment/releases/latest) (CyberOS-Setup-1.2.0.exe installer, plus a portable CyberOS.exe). It wraps the same app in a native Tauri window using WebView2. Builds are unsigned while code-signing certificate secrets are not configured, so Windows SmartScreen may show an "Unknown publisher" warning; verify the SHA-256 against SHA256SUMS-desktop.txt.

Project page: [www.shenouda.nl/interactive-desktop-environment](https://www.shenouda.nl/interactive-desktop-environment/).

[![OpenSSF Scorecard](https://raw.githubusercontent.com/joe-shenouda/joe-shenouda/main/assets/badges/scorecard-Interactive-Desktop-Environment.svg)](https://securityscorecards.dev/viewer/?uri=github.com/joe-shenouda/Interactive-Desktop-Environment)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Live demo](https://img.shields.io/badge/Live%20demo-online-2ea44f?style=flat-square)](https://www.shenouda.nl/interactive-desktop-environment/cyberos/)

![CyberOS desktop with Markdown Notes, Pixel Paint Studio and System Monitor tiled side by side in the Cyber theme](screenshot.png)

![CyberOS demo: Spotlight launcher opens the Terminal and runs neofetch, switch to the Cyber theme, draw in Pixel Paint Studio and open the desktop context menu](demo.gif)

## Overview

**CyberOS** is a 100% offline, zero-dependency **browser desktop operating system** built with vanilla HTML5, CSS, and JavaScript. It ships with **8 self-contained desktop applications**, a **Spotlight (`Ctrl/Cmd+K`) launcher**, **3 switchable OS themes**, **drag-to-edge & keyboard window snapping**, a **right-click desktop context menu**, **interactive calendar**, and persistent `localStorage` window state — with zero external CDNs or third-party scripts.

## Highlights

- **Spotlight Quick Launcher (`Ctrl/Cmd + K`):** Fuzzy-search and launch any app, theme, wallpaper, or window-layout action from the keyboard.
- **3 Switchable OS Themes + 5 Wallpapers:** Toggle live between **Glass** (translucent dark glass), **Cyber** (neon emerald terminal), and **Retro 95** (classic beveled desktop), persisted automatically in `localStorage`.
- **Window Snapping, Tiling & Touch Support:** Drag windows to left/right/top edges to snap or maximize, use `Alt+←` / `Alt+→` / `Alt+↑`, tile or cascade all open windows from the Start Menu or right-click desktop menu, and drag/resize with pointer or touch events.
- **Live Taskbar & Calendar Popover:** Track all running and minimized apps directly in the taskbar, cycle open windows with `Alt+Tab`, and click the clock for an interactive monthly calendar.

## Bundled Offline Applications (8)

1. **CyberOS Terminal** (`apps/terminal.html`) — Interactive virtual shell with an in-memory filesystem (`ls`, `cd`, `pwd`, `cat`, `echo >`, `touch`, `mkdir`, `rm`), command history (`↑`/`↓`), Tab autocomplete, `neofetch`, `matrix` digital rain, plus live host commands (`theme cyber`, `open paint`).
2. **Markdown Notes** (`apps/notes.html`) — Multi-note editor with live split Markdown preview, instant search, word/character count, `localStorage` auto-save, and `.md` export.
3. **Pixel Paint Studio** (`apps/paint.html`) — Canvas drawing studio with Pen, Line, Rectangle, and Eraser tools, brush size slider, 10-swatch palette + custom color picker, 25-step Undo, and 1-click PNG export.
4. **System Monitor** (`apps/monitor.html`) — Live 60-sample FPS sparkline graph, heap/CPU telemetry, and real-time active desktop process list with Focus and End controls.
5. **Game of Life** (`apps/game-of-life.html`) — Interactive Conway's Game of Life cellular-automaton canvas simulator.
6. **Infinite Story Generator** (`apps/story.html`) — Procedural chapter generator with history.
7. **Asteroids** (`apps/asteroids.html`) — Playable arcade space shooter (`←`/`→`/`↑`/`Space`).
8. **WebCalc Pro** (`apps/calculator.html`) — Keyboard-friendly calculator with a safe expression parser.

## Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl+K` / `Cmd+K` | Open Spotlight Launcher |
| `Alt+Tab` / `Alt+Shift+Tab` | Cycle open windows |
| `Alt+←` / `Alt+→` / `Alt+↑` | Snap active window Left / Right / Maximize |
| `Esc` | Close Spotlight, open menu, or active window |
| `Right-Click Desktop` | Open Desktop Context Menu |

## Run Locally & Test

```bash
git clone https://github.com/joe-shenouda/Interactive-Desktop-Environment.git
cd Interactive-Desktop-Environment
python3 -m http.server 8000
# Open http://localhost:8000

# Run smoke tests
node --test tests/smoke.test.mjs
```

## License

MIT. See [LICENSE](LICENSE). Created by Joe Shenouda ([www.shenouda.nl](https://www.shenouda.nl)).
