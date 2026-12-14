---
description: Implement a consolidated page, explorer, cart interaction, or detail template
---

# Feature Implementation Workflow

1. Check [PROJECT_STATE.md](../../PROJECT_STATE.md) and [docs/REQUIREMENTS.md](../../docs/REQUIREMENTS.md) for route scope and functional acceptance criteria.
2. Activate `improve-codebase-architecture`, `vercel-react-best-practices`, and `vercel-composition-patterns`.
3. Define or extend TypeScript interfaces in `src/types/content.ts`, verified records in `src/data/`, and repository functions in `src/lib/content.ts` before authoring UI components.
4. For Next.js 16 dynamic `[slug]` pages, type `params: Promise<{ slug: string }>` and implement `generateStaticParams` + `generateMetadata`.
5. Wrap any client component calling `useSearchParams()` inside `<Suspense>`.
6. For forms, validate with shared Zod v4 schemas via `react-hook-form` + `zodResolver`, and add `data-lenis-prevent` on scrollable modals/drawers.
7. Run `pnpm typecheck && pnpm lint` after completing the feature.
