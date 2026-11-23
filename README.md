# Anes — Portfolio

Personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS 4, Motion and Lucide React.

```bash
npm run dev     # development
npm run build   # production build
npm run start   # serve the production build
npm run lint
```

## Editing content

| What | Where |
| --- | --- |
| Name, intro, email, GitHub, LinkedIn, portrait, interests, nav links | `data/profile.ts` |
| Skills (add or remove freely) | `data/skills.ts` |
| ESICodeHub project, features, screenshots | `data/project.ts` |

- **Portrait:** replace `app/images/anesimage.jpeg` (or change the import at the top of `data/profile.ts`). Set `portrait` to `null` to show a placeholder.
- **Screenshots:** the two ESICodeHub images are `app/images/landingpage.png` and `app/images/analytics-dashboard.png.png`, imported in `data/project.ts`.
- **Contact form:** there is no backend. Submitting a valid form opens the visitor's email app with the message pre-filled. To send directly from the site, connect an email service (e.g. a route handler with Resend or Formspree).

## Structure

```
app/            routes (/, /about, /skills, /projects, /contact), layout, template, globals.css
components/     layout/, home/, about/, skills/, projects/, contact/, ui/
data/           editable content
```
