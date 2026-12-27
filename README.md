# Interactive Desktop Environment

Project page: [www.shenouda.nl/interactive-desktop-environment](https://www.shenouda.nl/interactive-desktop-environment/).


[![OpenSSF Scorecard](https://raw.githubusercontent.com/joe-shenouda/joe-shenouda/main/assets/badges/scorecard-Interactive-Desktop-Environment.svg)](https://securityscorecards.dev/viewer/?uri=github.com/joe-shenouda/Interactive-Desktop-Environment)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

[![Live demo](https://img.shields.io/badge/Live%20demo-online-2ea44f?style=flat-square)](https://joe-shenouda.github.io/Interactive-Desktop-Environment/)

<img src="https://i.postimg.cc/7YL9dzCD/344487626-7637ab0e-d797-4b94-be11-7ad73d672013.png" alt="Banner" style="width:100%;">

![Interactive Desktop Environment screenshot](screenshot.png)

## Overview
The Cyber-Consult Desktop is an interactive web-based desktop environment mimicking the appearance and functionality of a traditional operating system desktop. This project includes a customizable desktop background, interactive desktop icons, draggable and resizable application windows, and a functional taskbar with a start menu and clock. All four applications are self-contained pages in the `apps/` folder and run entirely in your browser - no external services, CDNs or iframes to third-party sites are needed. The five desktop icons and the wallpaper are bundled in `assets/` too, so the desktop works offline.

## Features
- **Customizable Desktop Background:** bundled wallpaper in `assets/background.jpg` that can be swapped for any image.
- **Interactive Taskbar:** a start button, a real-time clock and a taskbar button for every minimized window - click it to restore the window.
- **Start Menu:** opens and closes with the Start button, closes when you click the desktop or press `Esc`; items are keyboard focusable.
- **Desktop Icons:** five bundled icons that open real, self-contained applications in resizable and draggable windows (also reachable with `Tab` and `Enter`).
- **Application Windows:** draggable and resizable windows with minimize, maximize, and close buttons; the window you click comes to the front, and double-clicking the title bar maximizes or restores it.
- **Accessible:** desktop icons, window controls and the Start button are real buttons with `aria-label` text and visible keyboard focus outlines.

## Applications Included
1. **Game of Life** (`apps/game-of-life.html`): a canvas cellular-automaton simulator with Start/Pause, Step, Random and Clear, a live generation counter, and click-to-toggle cells.
2. **Infinite Story Generator** (`apps/story.html`): generates a new short story chapter every time you press **New chapter** and keeps a short history.
3. **Asteroids** (`apps/asteroids.html`): a playable canvas space shooter - `←`/`→` or `A`/`D` to turn, `↑`/`W` to thrust, `Space` to fire; `R` or a click restarts after game over.
4. **WebCalc Pro** (`apps/calculator.html`): a keyboard-friendly calculator (digits, `+ - * / % ( )`, `Enter` =, `Backspace`, `Esc` clears) with a safe built-in expression parser.
5. **Contact Joe Shenouda:** opens the LinkedIn profile in a new browser tab instead of trying to frame it.

## How to Use
1. **Start Menu:** Click the start button on the taskbar to open the start menu. Click outside the menu to close it.
2. **Clock:** The clock displays the current time in a 12-hour format with AM/PM.
3. **Desktop Icons:** Click any desktop icon to open the corresponding application. The application window will appear on the desktop.
4. **Application Windows:** 
   - **Move:** Click and drag the window header to move the window.
   - **Resize:** Click and drag the resize handle at the bottom-right corner to resize the window.
   - **Minimize:** Click the minimize button (_) to hide the window; it appears as a button on the taskbar and comes back when you click that button.
   - **Maximize/Restore:** Click the maximize button (□), or double-click the title bar, to enlarge the window. Click again (or double-click) to restore its previous size and position.
   - **Bring to front:** Click anywhere on a window and it moves above the other windows.
   - **Close:** Click the close button (✖) to close the window.

## Customization
- **Desktop Background:** Change the `background-image` URL in the `#desktop` style to update the desktop background.
- **Clock Format:** Modify the `updateClock` function in the script to change the clock format.
- **Add/Remove Applications:** create a self-contained HTML page under `apps/`, then add a desktop icon button and a `.window` block whose iframe has `data-src="apps/your-app.html"` and call `setupWindow(iconEl, windowEl)` in the script at the bottom of `index.html`.

## Installation
1. Clone or download the repository to your local machine.
2. Open `index.html` in a browser (double-click works for the desktop itself), or serve the folder for the most reliable iframe loading: `python -m http.server 8000` and open `http://localhost:8000`.

## Demo
Check out the live demo of this project [here](https://joe-shenouda.github.io/Interactive-Desktop-Environment/).

## Roadmap

- **More desktop apps:** add a notes app and a terminal-style demo that reuse the existing window manager.
- **Persisted desktop state:** remember window positions, sizes and z-order in `localStorage` between visits.
- **Themes:** a dark/light/retro theme switcher alongside the customizable wallpaper.
- **Touch and snap controls:** window-snap shortcuts and touch-friendly drag/resize for tablets.

## Contributing
If you wish to contribute to this project, please fork the repository and submit a pull request with your proposed changes.

## License
This project is licensed under the MIT License. See the LICENSE file for more details. Created by Joe Shenouda ( Cyber-Consult.org )
