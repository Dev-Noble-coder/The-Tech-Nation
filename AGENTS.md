# Agent notes

Same stack as DocuHealth-V2, trimmed for a marketing site: Vite 8, React 19 (+ React Compiler),
TypeScript 7 (native `tsc`), TanStack Router v1 (file routes), Tailwind 4, shadcn (radix-nova,
Phosphor icons), motion, Vitest 5, oxlint. Read the versioned docs; don't write their APIs from memory.

- Import with the `@/` alias, never `../`.
- Add UI primitives with `npx shadcn@latest add <name>`, then change their `import { cn } from "cn"`
  to `from "@/lib/utils"` — that `cn` knows the `type-*` text roles.
- Text styling uses the `type-*` roles in `src/index.css`, never ad-hoc size/weight/leading classes.
- Event facts (dates, schedule, prizes…) live in `src/features/landing/content/event.ts`. Change
  them there, not in components.
- Before finishing: `npm run typecheck && npm run lint && npm test` must pass.
