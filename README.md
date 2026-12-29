# dtsbourg.me

Personal site: Next.js (App Router), MDX articles, Tailwind CSS 4. Vercel deploys `main`.

```bash
npm install
npm run dev
```

- Articles live in `src/app/_articles/<date>-<slug>/<en|fr>/page.mdx`
- `NEXT_PUBLIC_SITE_URL` overrides the default `https://dtsbourg.me`
- Before pushing: `npm run lint`, `npm run format:check`, `npm run build`

TypeScript is held at 6.0 and ESLint at 9 until the plugins behind `eslint-config-next` support
newer versions. The `overrides` in `package.json` force patched versions of transitive packages.

Based on the Spotlight template, under the [Tailwind UI license](https://tailwindui.com/license).
