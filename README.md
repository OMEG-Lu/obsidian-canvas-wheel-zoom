# Canvas Wheel Zoom

An Obsidian plugin that makes mouse wheel zoom in/out on Canvas, while keeping trackpad gestures working normally.

## Why

Obsidian has a built-in setting (Settings > Canvas > Default Mouse Wheel Behaviour > Zoom), but enabling it breaks trackpad pinch-to-zoom — a known bug. This plugin gives you mouse wheel zoom without that trade-off.

## How it works

The plugin intercepts plain mouse wheel events on the canvas and re-dispatches them with `Ctrl+Cmd` modifier keys set, which triggers Obsidian's native zoom handler. Trackpad events (two-finger scroll and pinch-to-zoom) pass through unchanged.

Mouse wheel vs. trackpad is distinguished using the `wheelDeltaY % 120 === 0` heuristic — standard HID mouse ticks are always multiples of 120, while trackpad values are arbitrary.

| Input | Behavior |
|---|---|
| Mouse wheel | Zoom in/out |
| Trackpad two-finger scroll | Pan (unchanged) |
| Trackpad pinch-to-zoom | Zoom (unchanged) |

## Installation

1. Clone or download this repo
2. Copy `main.js`, `manifest.json`, and `styles.css` into your vault's `.obsidian/plugins/canvas-wheel-zoom/` directory
3. Enable the plugin in Settings > Community plugins

## Known limitations

- High-resolution scroll wheels in free-spin mode (e.g., Logitech MX Master) may not be detected as mouse input, since their `wheelDeltaY` values aren't multiples of 120.
- Desktop only (macOS/Windows/Linux). Canvas is not available on mobile.

## Development

```bash
npm install
npm run dev    # watch mode
npm run build  # production build
```

## License

MIT
