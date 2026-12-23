# AGENTS.md

Guide for AI agents working in this repo. Read this first.

## Project goal

An interactive CV for a software engineer, built as a small top-down game in the
style of the classic Game Boy monster-catching RPGs (Red / Blue / Silver era):
tile-like maps, a walking sprite, and a text box at the bottom of the screen.

- The player controls **Ali**, who lives in **Mallet Town**.
- Ali's best friend **Alex** lives next door.
- Both houses (and their bedrooms) contain items the player can interact with.
  Some items are flavour text. Others reveal a **CV section** of Ali's software
  engineering career.
- **Progression:** the player must find all 5 CV sections (`summary`, `skills`,
  `experience`, `projects`, `education`). Progress shows in the banner under the
  canvas (`ProgressBanner`), and found sections can be reopened from there.
- **Planned easter egg:** once all CV pieces are found, Ali's PC unlocks the
  original **Doom**, playable in the browser. It must stay locked until then.
- **No game engine.** Everything is plain TypeScript + React drawing to a
  `<canvas>` with a hand-written `requestAnimationFrame` loop. Do not add a game
  engine or canvas library (Phaser, Pixi, Kaboom, etc.).

Write original content and art direction. Do not copy names, characters, sprites,
maps or music from any existing game.

## Stack

- Next.js 16 (App Router) — see `package.json` for exact versions
- React 19, TypeScript (strict)
- Redux Toolkit + react-redux (UI / progression state)
- shadcn/ui (Radix primitives via `radix-ui`) + Tailwind CSS v4 (PostCSS) for
  the text box, modals, banner and mobile controls. `next-themes` for dark mode.
  Icons: `react-icons` in features, `lucide-react` inside shadcn components.
- Motion (`motion`, import from `motion/react`) for modal page transitions
- Jest + React Testing Library, ESLint

## Commands

```bash
npm run dev      # local dev server
npm run build    # production build
npm run lint
npm run test     # jest (npm run test:watch while iterating)
```

## Architecture

```
app/
  layout.tsx, page.tsx         # page shell; renders <GameCanvas/> + <ReduxModalsContainer/>
  globals.css                  # Tailwind import, shadcn theme tokens, game colours
components/ui/                 # shadcn components (button, dialog), added via shadcn CLI
lib/utils.ts                   # cn() = clsx + tailwind-merge
components.json                # shadcn CLI config
store/
  index.ts                     # configureStore, RootState, AppDispatch
  appSlice.ts                  # text box, modals, cvProgress, game mode
  appSlice.test.ts
  contentSlice.ts              # CV copy fetched from Google Docs
features/
  game-canvas/
    GameCanvas.tsx             # canvas element, TextBox, ProgressBanner, MobileControls
    useSetupCanvas.tsx         # wires hooks together and runs the game loop
    const.ts                   # CANVAS_WIDTH/HEIGHT, DEBUG_GAME flag
    state/
      gameState.ts             # module-level mutable game state + changeScene()
      types.ts                 # Player, Scene, PlayerDirection, ...
    scenes/scene-images.ts     # Scene -> background image path (public/)
    utils/
      useUpdatePlayer.tsx      # movement + collision each frame
      useHandleInteraction.tsx # Enter/Space -> openTextBox + setCvProgress
      useDrawerPlayer.tsx      # sprite animation (public/character-sprites/)
      useKeyboardInput.ts      # keysRef: Record<key, boolean>
      useImagePreloader.tsx, drawScene.ts, would-collide.ts, chunkText.ts
    debug/useCollisionDebug.ts # drag rectangles on canvas to measure new objects
  game-objects/
    collision-objects/
      index.ts                 # CollisionObject + Interaction types
      <scene>/<scene>-objects.ts   # walls, furniture, doors (doors call changeScene)
    interaction-objects/
      <scene>/<scene>-objects.ts   # things the player can press Enter/Space on
    scene-objects/
      index.ts                     # SceneObject type + OBJECT_IMAGE_SRC (public/objects/)
      scene-objects.ts             # SCENE_OBJECTS: Scene -> SceneObject[]
      <scene>/<scene>-objects.ts   # sprites drawn over the background (drawObjects)
  text-box/TextBox.tsx         # dialogue box (advance / back / yes-no confirm)
  scene-title/SceneTitle.tsx   # "Ali's House" / "Alex's House" card on entry from town (subscribeToSceneChange)
  progress-banner/ProgressBanner.tsx  # CV x/5 + icons that reopen found sections
  mobile-controls/MobileControls.tsx  # on-screen D-pad + A/B, writes into keysRef
  modals/
    ReduxModalsContainer.tsx   # renders the modal matching currentOpenModal
    *Modal.tsx          # one full CV section per modal
    useOpenModal.tsx
  shared/                      # SharedDialog (shadcn Dialog wrapper), barrel index.ts
  theme/ThemeProvider.tsx      # next-themes provider (class="dark" on <html>)
public/                        # scene backgrounds, character sprites, item gifs
```

### Two kinds of state (important)

1. **Game loop state — module-level mutable objects** in
   `features/game-canvas/state/gameState.ts`: `player`, `collisionObjects`,
   `interactionObjects`, `currentScene`, `currentGameMode`,
   `currentInteractionCooldownUntil`. The rAF loop reads and writes these every
   frame. This is **intentional** — do not move them into `useState` or Redux,
   it would cause re-render churn in the loop.
2. **UI / progression state — Redux** (`store/appSlice.ts`; fetched CV copy in
   `store/contentSlice.ts`): `cvProgress`,
   text box contents and step, `currentOpenModal`, `gameMode`,
   `introIsOpen`, `congratsMessageShown`, `interactionCooldownUntil`.
   `useSetupCanvas` mirrors `gameMode` and the cooldown from Redux into the
   module-level objects with `useEffect`, so the loop can read them cheaply.

### Game loop (`useSetupCanvas`)

Each frame: clear → draw scene background → `drawObjects` (scene sprites) → `updatePlayer` (only when
`gameMode === "game"`) → `handleInteraction` → draw player → draw
collision/interaction objects (transparent unless debugging) → debug overlay.

### Scenes

`Scene` = `mallet-town | ali-house | alex-house | ali-bedroom | alex-bedroom`.
Doors are `CollisionObject`s with an `action` that calls
`changeScene(scene, x, y, currentScene, collisionObjs, interactionObjs)`.
`wouldCollide` runs the `action` when the player touches the object.
`onBump(dispatch)` runs from `updatePlayer` when the player walks into an
object, for Redux events: the tall grass gap at the top of Mallet Town calls
`openTallGrassMessage` (CV sections left, or "more soon" once all found) and
sets `movementInputLock.pending` so a held key doesn't reopen it.

To add a scene:

1. Add it to `Scene` in `state/types.ts`.
2. Add the background to `public/` and `scenes/scene-images.ts`.
3. Create `features/game-objects/collision-objects/<scene>/` and
   `features/game-objects/interaction-objects/<scene>/` files.
4. Add door objects in both directions that call `changeScene`.

Set `DEBUG_GAME=true` in `.env.local` (restart dev) to draw boxes, measure new
objects with the mouse, and show the revalidate content button.

### Interactions and CV progression

An interaction object is a `CollisionObject` with an `interaction`:

```ts
interaction: {
  playerDirectionToActivate: "up",   // player must face the object
  modalType: "experience" | null,    // modal offered after the text (yes/no)
  cvSection: "experience" | null,    // marks this CV piece as found
  textBoxHeader: string | null,
  textBoxContent: string | null,     // flavour text; null when contentId set
  contentId?: "textbox.experience", // Google Doc copy, only source
}
```

Flow: Enter/Space while touching and facing the object →
`openInteraction(interaction)` thunk → `openTextBox(...)` (+ `setCvProgress(cvSection)` if set) → `TextBox` pages
through `chunkText` output → on a CV item the last step is a yes/no
**confirm** that opens the matching modal → `dismissTextBox` closes and sets a
short interaction cooldown. Text box flow lives in Redux thunks
(`advanceTextBox`, `retreatTextBoxChunk`, `activateTextBoxConfirmSelection`),
shared by keyboard and `MobileControls`.

Current CV items (check the files, they may change): Ali's bedroom has the
computer (`experience`) and bookshelf (`skills`); other sections live in the
other scenes' `interaction-objects`.

### CV content from Google Docs

CV copy lives in Google Docs, not in code. Single source: no fallback copy in
code, so it can't go stale.

- `features/content/content-sources.ts`: `CONTENT_SOURCES` maps a `ContentId`
  (`textbox.<section>` = plain text, `modal.<section>` = markdown) to a doc ID.
- `features/content/fetch-content.ts` (server only): fetches
  `https://docs.google.com/document/d/<ID>/export?format=txt|md`, cached 1h
  (`revalidate`). Export URLs have no CORS, so never fetch from the browser.
  Failed docs are dropped from `entries`. The text box and modal still
  open (the CV item is still marked found), but the missing copy throws a
  `ContentLoadError` that `ContentErrorBoundary`
  (`features/content/ContentErrorBoundary.tsx`) catches and shows
  "Failed to load content". Text box: `openInteraction` sets
  `textBoxContentFailed`. Modals: `MarkdownContent` throws, the boundary
  sits in `SharedDialog`.
- `features/content/parse-content.ts`: pure parsers (BOM, newlines). Tested.
- `app/page.tsx` (server) fetches → `app/HomeClient.tsx` dispatches
  `setContent` into `store/contentSlice.ts`.
- Text box: `openInteraction` reads `content.entries[contentId]`.
- Page copy: `page.<section>` docs (markdown) for the page around the game,
  e.g. `page.intro` = intro bio. `HomeClient` passes it from the server
  `content` prop (so it is in the first HTML) into
  `features/intro/IntroSection.tsx`, which renders it with
  `features/content/Markdown.tsx` inside a `ContentErrorBoundary`.
- Intro: `HomeClient` runs `openInteraction(INTRO_INTERACTION, true)` right
  after `setContent` (`textbox.intro`). `isIntro` sets `introIsOpen`; no doc
  → the game just starts.
  Modals: `features/modals/MarkdownContent.tsx` (react-markdown + remark-gfm,
  no raw HTML) renders `modal.<section>`. Long sections are split into
  pages: `modal.<section>.<n>` docs, ordered by a `<SECTION>_MODAL_PAGES`
  list in `content-sources.ts` (e.g. `SKILLS_MODAL_PAGES`).
- Live refresh: `GET /api/revalidate-content?secret=<REVALIDATE_SECRET>`
  (`app/api/revalidate-content/route.ts`) expires `CONTENT_CACHE_TAG`, so
  the next visit fetches fresh docs. 401 if the env var is unset or wrong.
- New doc: share as "Anyone with the link: Viewer", add its ID to
  `CONTENT_SOURCES`, set `contentId` on the interaction (or use
  `MarkdownContent` in the modal).

### Doom easter egg

- Unlock rule: two steps. `allCvSectionsFoundSelector` (every `CV_SECTIONS`
  value found) swaps the PC to its `unlocked` variant. Using the PC after
  that finds the floppy disk (`findDoomDisk`, `doomDiskFound`), and only
  then does `doomUnlockedSelector` go true (banner button, helmet).
- `Interaction.unlocked` is an optional variant `openInteraction` uses
  instead once all sections are found. Ali's computer
  (`interaction-objects/ali-bedroom/ali-bedroom-objects.ts`) shows the
  experience section before unlock, then offers the `"doom"` modal.
  Experience stays reachable from the progress banner.
- If the PC (an interaction with `unlocked`) finds the last section, the
  congrats chunk is skipped (`deferCongratsMessage`) so the experience text
  shows first. `showDeferredCongrats` opens it after "no" (`dismissTextBox`)
  or after the modal closes (`dismissAppModal`, used by `useOpenModal`).
  Any other last section shows the congrats chunk first, as before.
- `handleInteraction` runs every frame, so a held Enter calls
  `openInteraction` again. It does nothing unless `gameMode` is `"game"`
  (the intro bypasses this), so the PC can't reopen as its Doom variant.
- Progress banner ends with a green (`bg-game-green`) Doom button: a
  question mark while locked, the helmet icon (`DoomHelmetIcon`) once
  unlocked. It sets `gameMode` to `"text-box"` before opening the modal.
  Once unlocked the intro `PlayerCard` also draws
  `public/doom/doom-helmet.png` over the sprite.
- `features/modals/DoomModal.tsx`: own layout (title panel, 4:3 game screen,
  controls panel with `Keycap`s + full screen toggle). Overlay is the
  `bg-doom-faces` utility in `globals.css` (tiles `public/doom/doom-face.png`).
  On mobile `DoomTouchControls` (D-pad left, action keys right, legend below)
  posts `{ type: "doom-key", code, pressed }` to the iframe; `player.html`
  calls js-dos `ci.sendKeyEvent`. One pointer per button, so keys can be held
  together. Codes are js-dos `KBD_*` values.
- Game: js-dos 8 runs in a same-origin iframe (`public/doom/player.html`),
  so js-dos's global CSS and key handling stay out of the site. The modal
  shows a splash with a Play button; Play mounts the iframe, close unmounts
  it (emulator stops). The iframe is 4px larger than the rounded screen on
  every side so the screen's border clips the game.
- Runtime: `npm install` runs `scripts/copy-js-dos.mjs` (postinstall), which
  copies the js-dos player and DOSBox wasm from `node_modules/js-dos/dist`
  into `public/js-dos/` (gitignored).
- Bundle: `public/doom/doom.jsdos` = the shareware zip files unchanged, plus
  `.jsdos/dosbox.conf` (autoexec runs `DOOM.EXE -config ALI.CFG`).
- Key bindings: `public/doom/ALI.CFG` (plain text, DOS scan codes, matching
  `DOOM_CONTROLS`). Not in the zip: `player.html` fetches it and passes it
  to js-dos `initFs`, which writes it to `C:\ALI.CFG` at boot. Change
  controls in both places.
- js-dos caches the bundle (and any saved changes) in the browser (OPFS),
  keyed by URL, and unpacks it after `initFs` files, so a file in the bundle
  wins. `scripts/hash-doom-bundle.mjs` (run by postinstall, `dev`, `build`)
  hashes `doom.jsdos` + `ALI.CFG` into `public/doom/bundle-version.json`
  (gitignored). `player.html` loads the bundle as `doom.jsdos?v=<hash>`,
  so any change to either file gets a fresh cache.
- The game loop stays paused while the modal is open (`gameMode` is
  `"text-box"`). Only use the shareware/freely distributable Doom data.

## Conventions

- Feature-folder layout under `features/`; keep related code in its feature.
- Redux: one slice per domain; reducers, thunks and selectors live in the slice
  file. Type payloads with `PayloadAction<T>`. Selectors get an explicit
  return type: `export const fooSelector: (state: RootState) => Foo = ...`.
  Register new slices in `store/index.ts`.
- Prefer native browser / React / Next APIs over new dependencies.
- Client components need `"use client"`.
- UI: use shadcn/ui + Tailwind. Do not add Chakra, MUI, Emotion or other
  component / CSS-in-JS libraries.
  - Add components with `npx shadcn@latest add <name>`; they land in
    `components/ui/`. Customise with `className`, not by forking the file,
    unless the change should apply everywhere.
  - Merge classes with `cn()` from `@/lib/utils`.
  - Theme tokens (`bg-background`, `text-primary`, ...) and game colours
    (`bg-game-purple`, `bg-game-paper`, `bg-game-banner`) live in
    `app/globals.css` under `@theme`. Add new colours there, not as one-off hex.
  - The text box and banner sit on fixed light art, so they use fixed colours
    (black / purple), not theme tokens that flip in dark mode.
  - Modals go through `SharedDialog`. It stops Radix restoring focus on close
    (`onCloseAutoFocus` preventDefault) so it does not fight game focus.
    Layout (`PagedDialogBody`): with a `title`, a header panel (title + close)
    sits above a content panel. Pass `pages` (one node per page) for paging:
    prev / next sit inside the content panel at the bottom left (page
    scrolls above them), purple chevron icons next to close in the header
    (disabled at ends), dots below the panel; the content
    panel slides off screen and the next fades in (Motion), header stays.
    Arrow Left/Right page too, and so does a horizontal swipe of 50px or more
    on the content panel (left = next, right = prev, no visual cue). `children` = one page, no paging controls.
- Movement keys: arrows or WASD. Interact: Enter or Space. Mobile controls write
  into the same `keysRef`, so new input should go through it too.

## Testing

- Colocate `*.test.ts(x)` next to the file under test.
- Test reducers, selectors, thunks and pure utils (`chunkText`, `wouldCollide`).
  jsdom can't meaningfully assert on canvas drawing, so don't try.
- Use RTL queries (`getByRole`, `getByText`) over snapshots.

## More guidance

`.github/copilot-instructions.md` and `.github/instructions/*.instructions.md`
hold the same rules split by area (game-canvas, redux, testing, ui). Keep them in
sync with this file when the architecture changes.
