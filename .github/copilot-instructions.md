# Copilot Instructions for klusa-app

## Project Overview

- **Framework:** React 19 + TypeScript, powered by Vite for fast HMR and builds.
- **Entry Points:**
  - `src/main.tsx` (mounts `<App />`)
  - `src/App.tsx` (main UI component)
- **Styling:** CSS files in `src/` (e.g., `App.css`, `index.css`).
- **Assets:** Static files in `src/assets/` and `public/`.

## Developer Workflows

- **Start Dev Server:** `npm run dev` (Vite HMR)
- **Build:** `npm run build` (TypeScript + Vite)
- **Preview Production Build:** `npm run preview`
- **Lint:** `npm run lint` (TypeScript-aware ESLint)

## Linting & Code Quality

- ESLint config: see `eslint.config.js`.
  - Uses `typescript-eslint`, `react-hooks`, `react-refresh`.
  - Type-aware linting enabled for `.ts`/`.tsx` files.
  - Ignores `dist/`.
- For stricter or React-specific linting, see README for extending config with `eslint-plugin-react-x` and `eslint-plugin-react-dom`.

## Patterns & Conventions

- **Functional Components:** All UI in `src/` uses function components.
- **Single Responsibility:** Keep components focused; main logic in `App.tsx`.
- **No Custom State Management:** Only React hooks (`useState`, etc.) are used.
- **No API/Services Layer:** No external API calls or business logic separation yet.
- **Minimal Routing:** No router present; single-page app structure.
- **Assets:** Use imports for images (see `reactLogo` in `App.tsx`).

## Integration Points

- **Vite Plugins:**
  - `@vitejs/plugin-react` (Babel-based Fast Refresh)
  - Optionally, `@vitejs/plugin-react-swc` (SWC-based)
- **TypeScript Configs:**
  - `tsconfig.app.json` and `tsconfig.node.json` for builds/linting.

## Example: Adding a Component

```tsx
// src/MyButton.tsx
import { useState } from "react";
export function MyButton() {
  const [clicked, setClicked] = useState(false);
  return (
    <button onClick={() => setClicked(true)}>
      {clicked ? "Clicked!" : "Click me"}
    </button>
  );
}
```

## Key Files & Directories

- `src/` — All source code
- `public/` — Static assets
- `eslint.config.js` — Lint rules
- `README.md` — Setup and linting guidance

## Tips for AI Agents

- Follow the functional/component pattern in `App.tsx`.
- Use Vite's HMR for fast feedback; avoid custom build steps.
- Reference assets via import, not direct URLs.
- Extend linting via README instructions if needed.
- No custom business logic or API integration present; keep logic simple and local.

---

## Component Structure & Automation

## Mandatory Render Test

- **Each component must have a mandatory render test in its Storybook file (e.g. `Render` story) that verifies the component renders correctly.**

## TSDoc Commenting Requirement

- **All TypeScript files (`.ts`, `.tsx`) must be fully commented using TSDoc format.**
- Every exported function, class, interface, type, and component must have a TSDoc block describing its purpose, parameters, return values, and usage examples.
- Use tags such as `@fileoverview`, `@packageDocumentation`, `@public`, `@param`, `@returns`, `@example`, `@see`, `@deprecated` as appropriate.
- Comments must be kept up to date with code changes.

- **Each component must be in its own subfolder in `src/components/ComponentName/`.**
- For every component, create:
  - `ComponentName.tsx` — main component file
  - `ComponentName.test.tsx` — test file (unit/integration)
  - `ComponentName.stories.tsx` — Storybook file
  - `ComponentName.docs.md` — documentation file
- When refactoring a component, automatically update all related files in its subfolder.
- Add an `index.ts` file in each component folder to export the component:
  ```ts
  export * from "./ComponentName";
  ```
- In the parent `src/components/` folder, maintain an `index.ts` that re-exports all components:
  ```ts
  export * from "./ComponentA";
  export * from "./ComponentB";
  // ...
  ```
- Example folder structure:
  ```
  src/components/
    Button/
      Button.tsx
      Button.test.tsx
      Button.stories.tsx
      Button.docs.md
      index.ts
    Card/
      Card.tsx
      Card.test.tsx
      Card.stories.tsx
      Card.docs.md
      index.ts
    index.ts
  ```
- Always keep documentation, stories, and tests in sync with the component code.
