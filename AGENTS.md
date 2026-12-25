# AGENTS.md: PrepWise

## 1. Project Overview

PrepWise is an AI-powered exam prep SaaS. Students upload lecture PDFs, chat with an AI tutor that cites exact pages, and generate practice quizzes (MCQ, True/False, Short Answer) to track mastery before exams.

## 2. Tech Stack (Do Not Change Without Asking)

- Next.js (App Router) with TypeScript in strict mode (`src/` directory structure)
- Tailwind CSS v4 (CSS-first config in `src/app/globals.css`)
- shadcn/ui using **Base UI** (`@base-ui/react`), NOT Radix UI
- motion for animation
- lucide-react for icons, always `strokeWidth={1.5}`
- next-themes for light/dark mode (`class` strategy)
- ESLint and Prettier
- Package manager: **pnpm** (`pnpm-lock.yaml`). Never run `npm` or `npx`.

## 3. Commands and Definition of Done

- Dev server: `pnpm dev`
- Add shadcn component: `pnpm dlx shadcn@latest add <name>`
- Lint:fix: `pnpm lint:fix`
- Typecheck: `pnpm typecheck`
- Format:fix: `pnpm format:fix`
- Build: `pnpm build`

A task is only done when `pnpm lint:fix`, `pnpm typecheck`, and `pnpm build` all pass, and Prettier has formatted changed files.

## 4. Folder Structure

- `src/app/`: routes, layouts, `globals.css`, and thin page files only
- `src/components/ui/`: shadcn Base UI primitives only. Do not hand-edit unnecessarily.
- `src/components/shared/`: reusable app-wide pieces (`Logo`, `ThemeToggle`)
- `src/components/landing/`, `src/components/auth/`, `src/components/dashboard/`, `src/components/workspace/`: feature components
- `src/lib/motion.ts`: all big motion animation and one type of animation
- `src/lib/utils.ts`: `cn()` helper
- `src/lib/mock-data.ts`: all mock data
- `src/lib/services/`: typed service stubs for future backend calls
- `public/images/`: static images copied/adapted for runtime use
- `_design/`: Stitch exports. Reference only. **Never import from `_design/`.**
- `src/types/types.ts`: shared TypeScript interfaces and types
- `src/schema/`: Zod validation schemas organized by feature (`src/schema/auth/, src/schema/study-set/, src/schema/workspace/`)
- `src/components/form/`: shared TanStack Form field wrappers (`TextField, PasswordField, RegisterPasswordField, SelectField, CheckboxField`)
- `src/components/providers/`: client context providers (`MotionProvider, AppStoreProvider`)

## 5. Design Reference Rules (`_design/`)

`_design/` contains paired Light and Dark Stitch exports:

- Theme specs: `_design/prepwise_warm_paper_petrol_ink.md` and `_design/prepwise_warm_obsidian_seafoam.md`
- Landing: `_design/prepwise_landing_page/` (light) & `_design/prepwise_landing_page_warm_obsidian_refined/` (dark)
- Login: `_design/prepwise_login/` (light) & `_design/prepwise_login_warm_obsidian/` (dark)
- Register: `_design/prepwise_register/` (light) & `_design/prepwise_register_warm_obsidian/` (dark)
- 404: `_design/prepwise_404_not_found/` (light) & `_design/prepwise_404_not_found_warm_obsidian/` (dark)
- Dashboard: `_design/prepwise_student_dashboard/` (light) & `_design/prepwise_student_dashboard_warm_obsidian/` (dark)
- Study Sets: `_design/prepwise_study_sets/` (light) & `_design/prepwise_study_sets_warm_obsidian/` (dark)
- Study Workspace: `_design/prepwise_study_workspace/` (light) & `_design/prepwise_study_workspace_warm_obsidian/` (dark)

Rules:

- `screen.png` files define layout, spacing, and proportions. `.md` files define tokens. `code.html` files are reference only.
- Never copy raw Stitch HTML, inline styles, or hardcoded hex colors into components.
- If a Stitch export references images in `_design/.../images/`, copy needed assets to `public/images/` or replace mockups with clean React/shadcn UI.
- If a Stitch file conflicts with this document on colors or tokens, this document wins.

## 6. Color System: "Warm Paper & Petrol Ink"

Always use semantic classes. Never use raw hex values, arbitrary colors (`bg-[#...]`), or default Tailwind palette colors (`bg-blue-500`, `text-indigo-600`, `bg-purple-*`).

| Token (Class)         | Light (Warm Paper) | Dark (Warm Obsidian) | Usage                                       |
| :-------------------- | :----------------- | :------------------- | :------------------------------------------ |
| `background`          | `#FAF9F5`          | `#121314`            | App canvas                                  |
| `card`                | `#FFFFFF`          | `#1A1B1D`            | Cards, panels, bento tiles                  |
| `muted` / `secondary` | `#F1EFE9`          | `#232528`            | Chat bubbles, pills, subtle surfaces        |
| `accent`              | `#F3EFE6`          | `#25282B`            | Hover and interactive surfaces              |
| `border`              | `#E6E3DA`          | `#2C2E32`            | 1px hairlines and dividers                  |
| `foreground`          | `#18181B`          | `#F2F1EC`            | Primary text                                |
| `muted-foreground`    | `#66645E`          | `#9B9A94`            | Secondary and metadata text                 |
| `primary`             | `#0E5A64`          | `#4BB4BE`            | Main CTAs, active tabs, primary chart lines |
| `primary-foreground`  | `#FFFFFF`          | `#0B1415`            | Text on primary                             |
| `success`             | `#16794C`          | `#38B27B`            | Correct answers, mastery                    |
| `destructive`         | `#C93B3B`          | `#E55C5C`            | Wrong answers, weak-topic alerts            |
| `highlight`           | `#C86D1F`          | `#E59247`            | PDF citations, study streaks                |
| `sidebar`             | `#F1EFE9`          | `#1A1B1D`            | Sidebar background                          |

Color rules:

- Tokens live in `src/app/globals.css` and are mapped in `@theme inline`. Do not alter token values without asking.
- Use `bg-success/15 text-success` for correct-answer feedback cards.
- Use `bg-highlight/15 text-highlight` for citation pills and streak badges.
- Use `bg-destructive/15 text-destructive` for wrong answers and weak-topic alerts.
- Keep navbars, sidebars, and headers monochrome (`background`, `muted`, `border`, `foreground`).
- Landing sections in dark mode alternate smoothly between `bg-background` and `bg-card/40`.
- Reserve `--primary` exclusively for main CTAs, active states, and primary chart lines.
- Never use purple, indigo, or blue gradients, neon glows, heavy glassmorphism (only navbar `backdrop-blur-md` is allowed), or cold blue-slate dark backgrounds.

## 7. Typography

- Font: Inter via `next/font/google`
- Headings: `tracking-tight`
- AI explanations: `leading-relaxed`
- Dynamic/comparable numbers (scores, streaks, timers, percentages, page counts): `tabular-nums`

## 8. Geometry & Shadcn Base UI Rules

- **Base UI Pattern (CRITICAL):** This project uses shadcn with **Base UI (`@base-ui/react`)**, NOT Radix.
  - **Do NOT use `asChild`**. Use Base UI's `render` prop (e.g., `<Button render={<Link href="/login" />} nativeButton={false}>Log In</Button>`) or `buttonVariants()` on `<Link>`, matching how `src/components/ui/` is implemented. Inspect existing components in `src/components/ui/` before composing them.
- Cards: `rounded-xl border border-border bg-card` with no drop shadow. Shadows only on popovers, dropdowns, dialogs, and sheets.
- Buttons and inputs: `rounded-lg`
- Badges, pills, and citations: `rounded-full`
- Icons: `lucide-react`, `strokeWidth={1.5}`, sized `16`, `18`, or `20`px.
- Merge classes with `cn()` from `@/lib/utils`.
- Use canonical Tailwind v4 classes (e.g., `w-25`, not `w-[100px]`).

## 9. Code Standards

- TypeScript strict mode. No `any`. Type all props with interfaces.
- Server Components by default. Add `"use client"` only for state, effects, event handlers, theme toggles, tabs, sliders, or forms.
- One component per file. PascalCase filenames. Named exports for components; default exports only for Next.js pages and layouts.
- Keep `src/app/**/page.tsx` thin—compose from feature components.
- Put all mock data in `src/lib/mock-data.ts`. No inline data arrays in JSX.
- Forms: client-side validation, loading state with `Loader2` spinner, and submit handlers calling typed stubs in `src/lib/services/` with `// TODO: connect backend`.
- Accessibility: semantic HTML, `<label>` for every input, `aria-label` on icon-only buttons, visible `focus-visible` rings, 44px mobile touch targets, WCAG AA contrast.
- Responsive: verify at `375px`, `768px`, and `1440px`.
- Do not install new packages without asking.

## 9B. Motion & Animation Rules (`motion/react` + Next.js Performance)

- Package: `motion` (import from `"motion/react"`).
- **Editorial Motion Feel:** Calm, crisp, tactile—like turning pages on heavy stationery. Use restrained ease-out curves (`[0.22, 1, 0.36, 1]`) and subtle `12px–16px` Y-translations. No bouncy/cartoony springs or flashy parallax slop.
- **Centralized Big Animations (`src/lib/motion.ts`):** All shared/complex animation variants, stagger presets, tab/panel transitions, and viewport configs (`{ once: true, amount: 0.15 }`) MUST live in `src/lib/motion.ts` (pure TypeScript, no `"use client"`). Small one-off micro-interactions may live inline or in CSS.
- **Strict `"use client"` Boundary Discipline:**
  - Never add `"use client"` to a whole page or large static section just to animate it.
  - Wrap root app with `<LazyMotion features={domAnimation}>` and `<MotionConfig reducedMotion="user">` inside a small client `MotionProvider`.
  - Use thin `"use client"` wrapper primitives (`ScrollReveal`, `StaggerGroup`, `StaggerItem` using `m.*`) in `src/components/shared/MotionPrimitives.tsx` so parent sections stay Server Components via `children`.
  - Use simple Tailwind CSS transitions (`transition-colors`, `transition-transform`, `active:scale-[0.98]`) for basic hover/press states instead of JS motion where possible.
- **LCP & GPU Safety:** Never set `initial={{ opacity: 0 }}` on above-the-fold Hero `<h1>` or primary CTA. Only animate GPU-composited properties (`transform`, `opacity`).

## 10. Routes

- `/`: Landing
- `/login`: Login
- `/register`: Register
- `src/app/not-found.tsx`: 404

Auth and route protection are out of scope for now. Use stubs.

## 11. Dark Mode

- Handled by `next-themes` (`attribute="class"`). Use shared `ThemeToggle`.
- Components must adapt via semantic tokens alone. Check both themes before completing any task.

## 12. Workflow for Every Task

1. Read `AGENTS.md`, `components.json`, existing `src/components/ui/*`, and the relevant `_design/` folder (`screen.png` + `.md`) before writing code.
2. List the components to create/update, then implement.
3. Run `pnpm lint`, `pnpm typecheck`, `pnpm format:fix`, and `pnpm build`. Fix all errors.
4. Verify light and dark modes at `375px`, `768px`, and `1440px`.
5. Summarize files changed, any deviations from Stitch, and backend TODOs.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
