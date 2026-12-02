# ExamFormTools – GitHub Pages Deployment Instructions

**ExamFormTools** (*Everything for Your Exams*) is a 100% client-side static web application. Every image resize, signature cleanup, Image-to-PDF conversion, and calculator runs locally in the user's browser with zero backend uploads or paid APIs.

## Local Development

```bash
npm install
npm run dev
```

## Build Static Output (`HTML` / `CSS` / `JS`)

```bash
npm run build
```

The production static files are generated inside the `dist/` folder.

## Deploying to GitHub Pages

### Option A: Automated GitHub Actions (Recommended)

1. Push your repository to GitHub (`main` branch).
2. If hosting at `https://<username>.github.io/<repo-name>/`, configure `base: '/<repo-name>/'` (or `base: './'`) in `vite.config.ts`.
3. In your GitHub repository, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy ExamFormTools to GitHub Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

5. Push to `main` and your site will be live on GitHub Pages.

### Option B: Manual Upload of `dist/`

Run `npm run build`, push the contents of `dist/` to the `gh-pages` branch, and select `gh-pages` in **Settings → Pages**.
