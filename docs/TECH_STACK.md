# TECH_STACK.md — Installed Dependencies & Configuration Reference

---

## 1. Runtime & Tooling Environment

- **Node.js:** `v26.x`
- **Package Manager:** `pnpm` (`v12.x`)
- **Framework:** Next.js `16.5.1` (App Router, Turbopack dev server)
- **Language:** TypeScript `5.9.3` (`strict: true`)

---

## 2. Installed Package Matrix

| Package | Installed Version | Purpose |
|---|---|---|
| `next` | `^16.5.1` | App Router, SSG (`generateStaticParams`), `next/image`, `next/font` |
| `react` / `react-dom` | `^19.3.1` | UI runtime & React Server Components |
| `tailwindcss` / `@tailwindcss/postcss` | `^4.3.5` | CSS-first Tailwind v4 design tokens (`@theme inline`) |
| `gsap` | `^3.15.1` | Core animation engine, `ScrollTrigger`, `SplitText`, `Flip`, `CustomEase` |
| `@gsap/react` | `^2.1.2` | React 19-safe `useGSAP()` lifecycle & context cleanup |
| `lenis` | `^1.3.30` | Smooth inertial scroll (`lenis/react` synced to `gsap.ticker`) |
| `motion` | `^15.0.2` | Lightweight UI micro-interactions & presence transitions where appropriate |
| `radix-ui` | `^1.8.4` | Accessible headless primitives (`Dialog`, `Sheet`, `Select`, `Label`, `Slot`) |
| `lucide-react` | `^1.90.0` | Crisp editorial iconography |
| `class-variance-authority` / `clsx` / `tailwind-merge` | Latest | Type-safe component variants and `cn()` class merging |
| `react-hook-form` | `^7.93.0` | Performant uncontrolled/controlled form state |
| `zod` | `^4.6.7` | Schema validation for forms and typed content |
| `@hookform/resolvers` | `^7.0.16` | Native Zod v4 adapter (`zodResolver`) for React Hook Form |

---

## 3. Key Configuration Files

### Tailwind CSS v4 ([src/app/globals.css](../src/app/globals.css) & [postcss.config.mjs](../postcss.config.mjs))
- Uses `@import "tailwindcss";` and `@theme inline { ... }` directly in `src/app/globals.css`.
- **Do not** add a legacy `tailwind.config.js` or `tailwind.config.ts`.

### Next/Image Remote Patterns ([next.config.ts](../next.config.ts))
Pre-configured for AVIF/WebP optimization across:
- `https://images.unsplash.com/**`
- `https://plus.unsplash.com/**`
- `https://birdlifenepal.org/public/**`
- `https://www.birdlifenepal.org/public/**`
- Local static files in `public/images/**` (including `public/images/hero/` for the custom Danphe hero image).

### Zod v4 + React Hook Form Pattern
`@hookform/resolvers` v7 natively supports Zod v4 schemas:

```tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.email("Please enter a valid email address"),
  phone: z.string().min(7, "Please enter a contact number"),
  subject: z.string().optional(),
  message: z.string().min(10, "Please share a few more details"),
});

type ContactFormValues = z.infer<typeof contactSchema>;
```
