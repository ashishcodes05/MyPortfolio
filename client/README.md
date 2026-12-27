# Ashish Kumar Sahu — Portfolio

A responsive, static-first Next.js App Router portfolio. Content lives in `src/data/portfolio.ts`. MovTick and Vistoria use static captures of their public demos. SwiftStash uses the supplied homepage screenshot. The queue study uses a labeled illustration.

## Run locally

Use Node.js 24.x and npm.

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Verify

```bash
npm run check
npm start
```

The check command runs ESLint, TypeScript checks and a production build. Run it before publishing.

## Deploy to Vercel

Extract the archive if needed. From the folder containing package.json, run the following command when ready to publish.

```bash
npx vercel --prod
```

Alternatively, push the project to a Git repository and import it in Vercel. Use the Next.js preset, Node.js 24.x and the default build and output settings.

Keep Vercel system environment variables enabled. The site uses VERCEL_PROJECT_PRODUCTION_URL for canonical links, social previews and the sitemap. To override it, set NEXT_PUBLIC_SITE_URL to your full production origin (for example, https://portfolio.example.com) and rebuild. Preview deployments request no indexing.

After publishing, verify /robots.txt, /sitemap.xml, /social-preview.png and the résumé download on the production domain.

The résumé and portrait are public files in public/. Update the portfolio content in src/data/portfolio.ts.
