---
description: "Use when building or styling React UI: shadcn/ui components, Tailwind classes, dialogs, the text box, banner or mobile controls."
applyTo: "{app,components,features}/**/*.tsx"
---

# UI Guidelines

- UI is [shadcn/ui](https://ui.shadcn.com) (Radix primitives from the
  `radix-ui` package) styled with Tailwind CSS v4. Don't add Chakra, MUI,
  Emotion or other component / CSS-in-JS libraries.
- Add components with `npx shadcn@latest add <name>`; config is
  [components.json](../../components.json) and they land in
  [components/ui/](../../components/ui/). Customise per use with `className`;
  only edit the component file when the change should apply everywhere.
- Merge classes with `cn()` from [lib/utils.ts](../../lib/utils.ts).
- Theme tokens and game colours (`bg-game-purple`, `bg-game-paper`,
  `bg-game-banner`) live in [app/globals.css](../../app/globals.css) under
  `@theme`. Add new colours there instead of repeating hex values.
- Dark mode is the `dark` class on `<html>`, set by `next-themes`
  ([ThemeProvider](../../features/theme/ThemeProvider.tsx)). The text box and
  progress banner sit on fixed light art, so they use fixed colours, not tokens
  that flip in dark mode.
- CV modals go through [SharedDialog](../../features/shared/SharedDialog.tsx).
  It blocks Radix focus restore on close so it doesn't fight game focus.
  Layout ([PagedDialogBody](../../features/shared/PagedDialogBody.tsx)): header
  panel (title + close) above a content panel. Pass `pages` to page the content
  panel (prev / next inside it at the bottom, icon prev / next in the header, dots below, Motion slide-out / fade-in); page
  docs are `modal.<section>.<n>`.
- Icons: `react-icons` in feature code; `lucide-react` inside shadcn components.
- Game buttons are moved by focus (`ref.focus()`), so style the selected state
  with `focus:` classes, not only `focus-visible:`.
