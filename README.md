This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Doom runtime files

Doom runs in the browser with [js-dos](https://js-dos.com). `npm install`
runs a `postinstall` script, `scripts/copy-js-dos.mjs`, that copies the js-dos
player and the DOSBox emulator files (`.js` and `.wasm`) from
`node_modules/js-dos/dist` into `public/js-dos/`.

`npm run dev` and `npm run build` run the same copy first, so the folder is
always there and matches the installed `js-dos`. `public/js-dos/` is
gitignored.

The game data itself (`public/doom/doom.jsdos`) is committed and is not part
of this step.

js-dos caches the bundle in the browser by URL. So `npm install`, `npm run dev`
and `npm run build` also run `scripts/hash-doom-bundle.mjs`. It hashes
`doom.jsdos` and `ALI.CFG` into `public/doom/bundle-version.json` (gitignored).
`player.html` adds that hash to the bundle URL, so browsers drop the old copy
whenever either file changes.

## Updating Doom key mappings

1. Edit `public/doom/ALI.CFG`. Each `key_*` line takes a PC scan code, for
   example `key_fire		31` binds fire to S. Look up codes in
   `public/doom/KEY-CODES.md`.
2. Update `DOOM_CONTROLS` in `features/modals/DoomModal.tsx` so the keycaps
   shown in the modal match.

`public/doom/player.html` loads `ALI.CFG` into the game when it starts, so you
don't need to rebuild `doom.jsdos`. Restart `npm run dev` (it refreshes the
cache hash), reload the page and press Play to test.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
