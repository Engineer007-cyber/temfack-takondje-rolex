# Temfack Takondje Rolex — Portfolio

A one-page portfolio for Temfack Takondje Rolex, a software engineer and full-stack developer. It has a hero section, About, Skills, Projects (with case studies), Experience, Contact (with a form handled by Netlify Forms), a footer, and a printable résumé at `/resume`.

## Tech
React 19, TanStack Start, TypeScript, Tailwind CSS v4, Vite, lucide-react icons, and self-hosted Bricolage Grotesque, Geist and Geist Mono fonts. It's hosted on Netlify.

## Run locally
```bash
pnpm install
pnpm dev            # http://localhost:3000
# or with Netlify emulation:
netlify dev --port 8889
```

## Editing content
All content lives in `src/data/`: `profile.ts`, `skills.ts`, `projects.ts` and `experience.ts`. You don't need to edit any components to change it.

## Roadmap
- Replace the sample projects, experience, education and stats with real ones.
- Add real project screenshots and links (the `image`, `liveUrl` and `sourceUrl` fields).
- Turn on form detection so contact messages are delivered.
- Update the contact form tests to cover the new Subject field.
- Later: blog, testimonials, filtering projects by technology, light theme.
