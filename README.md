# ExamFormTools — Everything for Your Exams

**ExamFormTools** is a fast, responsive, privacy-first web platform built for Indian students, competitive exam aspirants, and government job applicants.

## Key Features Implemented

1. **Photo Tools (100% Browser-Local Canvas Processing)**
   - **Photo Resizer** (UPSC, SSC, IBPS, NTA, RRB presets, custom px, target Max KB compression, Name & Date of Photo strip)
   - **Signature Resizer** (Auto-crop, white paper cleanup, black/blue ink sharpening, 10–20 KB compression)
   - **Image Compressor** (Target KB & quality compression with size-saved metrics)
   - **Image Cropper** (Visual crop bounds, rotate 90°, flip horizontal, JPG/PNG export)
   - **JPG to PNG** & **PNG to JPG** (with background fill color picker)
   - **Image to PDF** (Multi-page marksheet/certificate PDF builder)
   - **Passport Photo Maker** (Single 3.5×4.5 cm or printable 4×6 and A4 sheets with JPG & PDF export)

2. **PDF Tools (100% Browser-Local via `pdf-lib` & `pdfjs-dist`)**
   - **PDF Compressor** (Lossless stream cleanup + scanned PDF DPI/JPEG re-compression)
   - **PDF Merger** (Reorder and combine multiple PDFs)
   - **PDF Splitter** (Extract custom page ranges like `1-3, 5` or split every page)
   - **Image to PDF**
   - **PDF Page Preview** (Render real PDF pages on canvas)
   - **PDF to Image** (Export PDF pages as PNG or JPG at up to 2× resolution)

3. **Calculators (10 Calculators)**
   - Age Calculator (with Central Govt category relaxation check), Percentage Calculator, Marks Calculator, CGPA Calculator, GPA Calculator, Average Calculator, Date Calculator, Simple Interest, Compound Interest, and EMI Calculator.

4. **Student Tools (8 Utilities)**
   - Resume Builder (with live A4 preview & downloadable vector PDF), Resume Templates, Cover Letter Generator (offline structured templates), Word Counter, Character Counter, Typing Speed Test (live WPM, accuracy %, and countdown timer), Study Timetable Maker, and Exam Preparation Planner.

5. **Admin-Managed Official Exam & Scholarship Directory**
   - Government Jobs (Central, State, Railway, Banking, Police, Teaching)
   - Admit Cards, Exam Results (Board, University, Govt), Exam Forms, and Scholarships (Government, State, Private)
   - Every entry displays `lastVerified` and links directly to verified `.gov.in`, `.nic.in`, `.ac.in`, or official foundation domains without fabricated deadlines or vacancy counts.

## Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- `lucide-react` icons
- `pdf-lib` + `pdfjs-dist` (bundled local Web Worker — zero external server calls)
- Browser-native HTML5 Canvas, FileReader, Blob, and `localStorage`

## Static Content Management (Updating Jobs, Results & Scholarships)

Because this application runs as a zero-backend static site, all directory records live in:
- `src/data/contentRegistry.ts`

To update a job notice, admit card link, result portal, or scholarship entry:
1. Open `src/data/contentRegistry.ts`.
2. Update `LAST_VERIFIED_DATE` and edit or append an object in `GOVERNMENT_JOBS_DATA`, `ADMIT_CARDS_DATA`, `EXAM_RESULTS_DATA`, `EXAM_FORMS_DATA`, or `SCHOLARSHIPS_DATA`.
3. Only include verified official URLs and factual details.
4. Run `npm run lint` and `npm run build` to verify and regenerate `dist/`.

## Features Requiring Future External Integration

The static edition intentionally avoids paid APIs and unauthenticated backends:
- **Automated Live Exam Scraping / Feeds**: Currently managed statically in `src/data/contentRegistry.ts`. Connecting an authenticated backend CMS (e.g., Supabase, Firebase, or a Node/PostgreSQL API) would allow live admin publishing without rebuilding.
- **Newsletter Email Delivery**: The newsletter form validates emails and consent locally. To send actual emails, connect the form submission handler to a static-friendly mailing provider (such as Buttondown, Mailchimp, or a serverless webhook).
- **Contact Form Relay**: Validates inputs locally; attach a serverless endpoint (Formspree / Resend / backend API) for automated ticket forwarding.

## Local Setup & Build

```bash
npm install
npm run dev
```

Verify types and build static assets:

```bash
npm run lint
npm run build
```

## Free Deployment on GitHub Pages

1. Push the project to a GitHub repository (`main` branch).
2. If deploying to a project path (`https://<username>.github.io/<repo>/`), set `base: './'` in `vite.config.ts` so all relative assets and the PDF.js worker load cleanly.
3. In GitHub **Settings → Pages → Build and deployment**, choose **GitHub Actions**.
4. Add `.github/workflows/deploy.yml` running `npm ci && npm run build` and deploying `./dist` via `actions/deploy-pages@v4`.
