# Doom key codes

`ALI.CFG` binds keys with PC scan codes (decimal). Find the key below and put
its number next to the action, e.g. `key_fire		31` makes S fire.

After changing `ALI.CFG`, update `DOOM_CONTROLS` in
`features/modals/DoomModal.tsx` so the on-screen keycaps match.

## Letters

| Key | Code |
|---|---|
| A | 30 |
| B | 48 |
| C | 46 |
| D | 32 |
| E | 18 |
| F | 33 |
| G | 34 |
| H | 35 |
| I | 23 |
| J | 36 |
| K | 37 |
| L | 38 |
| M | 50 |
| N | 49 |
| O | 24 |
| P | 25 |
| Q | 16 |
| R | 19 |
| S | 31 |
| T | 20 |
| U | 22 |
| V | 47 |
| W | 17 |
| X | 45 |
| Y | 21 |
| Z | 44 |

## Number row

| Key | Code |
|---|---|
| 1 | 2 |
| 2 | 3 |
| 3 | 4 |
| 4 | 5 |
| 5 | 6 |
| 6 | 7 |
| 7 | 8 |
| 8 | 9 |
| 9 | 10 |
| 0 | 11 |
| - | 12 |
| = | 13 |

## Modifiers and special keys

| Key | Code |
|---|---|
| Esc | 1 |
| Backspace | 14 |
| Tab | 15 |
| Enter | 28 |
| Ctrl | 29 |
| Left Shift | 42 |
| Right Shift | 54 |
| Alt | 56 |
| Space | 57 |
| Caps Lock | 58 |

## Punctuation

| Key | Code |
|---|---|
| [ | 26 |
| ] | 27 |
| ; | 39 |
| ' | 40 |
| ` | 41 |
| \ | 43 |
| , | 51 |
| . | 52 |
| / | 53 |

## Arrows and navigation

| Key | Code |
|---|---|
| Up | 72 |
| Down | 80 |
| Left | 75 |
| Right | 77 |
| Home | 71 |
| End | 79 |
| Page Up | 73 |
| Page Down | 81 |
| Insert | 82 |
| Delete | 83 |

## Function keys

| Key | Code |
|---|---|
| F1 | 59 |
| F2 | 60 |
| F3 | 61 |
| F4 | 62 |
| F5 | 63 |
| F6 | 64 |
| F7 | 65 |
| F8 | 66 |
| F9 | 67 |
| F10 | 68 |
| F11 | 87 |
| F12 | 88 |

## Gotchas

- Right Ctrl and Right Alt send the same code as the left ones.
- Arrow keys send the same codes as numpad 8 / 4 / 6 / 2.
- Avoid keys Doom already uses: Esc (menu), F1–F12 (help, save, load,
  options), 1–7 (weapons), `-` / `=` (screen size), Tab (map).

## Current bindings (`ALI.CFG`)

| Action | Setting | Code | Key |
|---|---|---|---|
| Turn right | `key_right` | 77 | Right |
| Turn left | `key_left` | 75 | Left |
| Forward | `key_up` | 72 | Up |
| Back | `key_down` | 80 | Down |
| Strafe left | `key_strafeleft` | 30 | A |
| Strafe right | `key_straferight` | 32 | D |
| Fire | `key_fire` | 31 | S |
| Use / open | `key_use` | 17 | W |
| Strafe (hold) | `key_strafe` | 56 | Alt |
| Run (hold) | `key_speed` | 57 | Space |
