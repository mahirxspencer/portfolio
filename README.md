# Md Mahir Hossain — Personal Engineering Portfolio

A sleek, fast, production-grade engineering portfolio for **Md Mahir Hossain** (Software Development Engineer, Applied AI Developer, and Data Engineer), architected to showcase durable backend engineering ([Relay](https://github.com/mahirxspencer/relay): at-least-once webhook delivery, leased claims, measured throughput), low-level work, and applied AI/ML (7B LLaMA-2 4-bit QLoRA fine-tuning).

---

## ⚡ Tech Stack & Architecture

- **Framework:** Next.js 14 (App Router) + TypeScript
- **Export Target:** Static HTML export ready (`output: 'export'`, `images: { unoptimized: true }`)
- **Styling:** Tailwind CSS with custom obsidian dark theme (`#09090b`), elevated cards (`#111116`), and subtle emerald (`#10b981`) & cyan (`#38bdf8`) accents
- **Typography:** `Inter` for clean UI/body copy, `JetBrains Mono` for technical tags, dates, metrics, and terminal accents
- **Icons:** `lucide-react` (1.5px stroke)
- **Deployment Compatibility:** Vercel, Cloudflare Pages, GitHub Pages, Netlify, AWS S3 / CloudFront

---

## 🚀 Quickstart

Run development server:
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

Build for production static export:
```bash
npm run build
```
The static HTML/CSS/JS export will be generated inside the `/out` directory.

---

## 🛠️ Data Architecture & Customization

All portfolio content, toggles, projects, experiences, and links are strictly centralized in:
📂 **`src/data/portfolio.ts`**

### Key Configuration Options:
1. **Name & Identity:**
   - `fullName: "Md Mahir Hossain"` (*CRITICAL RULE: No period after `Md`*)
   - `shortName: "Mahir Hossain"`
2. **Location Toggle:**
   - Easily swap between `"Denver, CO"` and `"New York, NY"`
3. **Experience Visibility Toggle:**
   - Toggle any role with `show: true` or `show: false`
   - *KPMG compliance notice:* Job title is strictly listed as `Software Development Engineer (Engineer, Development)`. Never use "Founding Engineer". Bullets are 100% non-confidential.
4. **Project Links:**
   - The four featured cards link to [relay](https://github.com/mahirxspencer/relay), [disk-ivfpq](https://github.com/mahirxspencer/disk-ivfpq), [election-access-visualizer](https://github.com/mahirxspencer/election-access-visualizer) and [PixelVolumeMixer](https://github.com/mahirxspencer/PixelVolumeMixer). Engineering Lab entries keep placeholder `#` URLs until those repos ship.
5. **Engineering Lab / Upcoming Projects:**
   - Flip `show` on an Engineering Lab entry to show or hide it. The three current entries have no public repository yet.

---

## 📂 Project Structure

```text
├── public/
│   ├── favicon.svg             # Minimalist 'MH' vector favicon
│   ├── resume.pdf              # Downloadable candidate resume
├── src/
│   ├── app/
│   │   ├── globals.css         # Dark/light theme vars, grid pattern, scrollbar
│   │   ├── icon.svg            # Next.js app icon
│   │   ├── layout.tsx          # Root layout with SEO OpenGraph & theme anti-flash
│   │   ├── page.tsx            # Main portfolio single-page layout
│   │   ├── robots.ts           # Dynamic robots.txt
│   │   └── sitemap.ts          # Dynamic sitemap.xml
│   ├── components/
│   │   ├── Contact.tsx         # Privacy-compliant contact & 1-click email copy
│   │   ├── Education.tsx       # Stony Brook (Magna Cum Laude), Google Code2Career, NYU
│   │   ├── Experience.tsx      # Interactive career timeline with impact metrics
│   │   ├── Footer.tsx          # Technical closing, back-to-top, verification badge
│   │   ├── Hero.tsx            # Hero headline, proof pills Bento grid, primary CTAs
│   │   ├── InteractiveTerminal.tsx # Simulated interactive systems console
│   │   ├── Navbar.tsx          # Sticky blur header, links, theme switch, quick copy
│   │   ├── ProjectModal.tsx    # System design & architecture deep-dive modal
│   │   ├── Projects.tsx        # Filterable project grid (All / AI & Data / Full-Stack / Systems)
│   │   ├── Skills.tsx          # Technical toolchain matrix (no progress bars)
│   │   └── ThemeProvider.tsx   # Light/dark mode context provider
│   ├── data/
│   │   └── portfolio.ts        # Central typed data file
│   └── lib/
│       └── utils.ts            # Tailwind class merge helper
├── next.config.mjs             # Next.js configuration (output: export)
├── tailwind.config.ts          # Tailwind theme and custom utility definitions
├── tsconfig.json               # Strict TypeScript configuration
└── package.json
```

---

## 🔒 Privacy Guardrails
- No personal phone number or physical street address is published anywhere on the site.
- Public inquiries are routed through a 1-click copy email button and direct `mailto:mahirusa03@gmail.com`.
- Zero client analytics trackers or unverified third-party scripts.
