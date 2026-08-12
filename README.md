# IEEE GRSS Rwanda Website

Website of IEEE GRSS Rwanda, a student-led remote sensing community connecting
participating IEEE Student Branches in Rwanda. The unit formally operates as a
Joint Student Branch Chapter.

Built with [Next.js](https://nextjs.org) (App Router) and
[Tailwind CSS](https://tailwindcss.com), using the GRSS web palette from
grss-ieee.org (deep blue `#0C5297`, navy `#094075`, light blue `#6EB8E7`,
GRSS red `#DE1831`) with Roboto typography. The logo and favicon are the
official GRSS files from grss-ieee.org.

## Pages

- `/` — Home: hero banner, society quick links, events, highlights
- `/about` — Mission, Joint SBC structure, technical scope
- `/events` — Upcoming and past events
- `/team` — Executive committee
- `/membership` — Benefits and how to join IEEE + GRSS
- `/contact` — Contact details and partnership info

## Updating content

Most content lives in one file: [`src/data/site.ts`](src/data/site.ts).
Edit it to add events, update the executive committee, or change contact
details. Officer photos go in `public/team/`.

Items marked `TODO` in that file (official email, social handles, and student
leader names) still need to be confirmed.

Photos in `public/images/` are Unsplash placeholders (free license, no
attribution required). Replace them with real Joint SBC photos as soon as
event photography exists, keeping the same filenames.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Deployment

The site is designed to deploy on [Vercel](https://vercel.com): import the
GitHub repository, accept the default Next.js settings, and every push to
`main` deploys automatically.
