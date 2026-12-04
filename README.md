# MABUSUBHANI — THE EXPERIENCE

Personal portfolio for **D Mabusubhani**, a B.Tech Computer Science and Engineering student at **MAHE Bengaluru**, crafted in a dark black, crimson, and purple atmospheric visual language.

## Six Independently Navigable Pages

1. **About** (`/about`) — Hero with personal portrait, quick overview modal, profile dossier, and portfolio section rail.
2. **Academic & Technical Journey** (`/journey`) — Semester 1–3 academic progression, CS Fundamentals (`Data Structures & Algorithms`, `DBMS`, `Operating Systems`, `OOPs`), technical capabilities, and academic summary sheet.
3. **Projects** (`/projects`) — Desktop scroll-pinned horizontal showcase, mobile swipe rail, and expandable case-study modals for **StudyVerse**, **Axiom Map**, and **B-Prism** *(In Progress)*.
4. **Beyond Academics** (`/beyond-academics`) — Entrepreneurial **Initiative**, **Freelancing**, **Google Gemini Campus Ambassador**, **VSO Membership**, **Kindle Editions & Medium Articles**, **Mutual Fund Investing**, and **Trading Interests**.
5. **Gallery** (`/gallery`) — Dedicated categories for **Certificates** (HackSprint 24-Hour Hackathon, Adobe University Hackathon, Powernext-AI), **Achievements**, and **Team Photographs** (MAHETHON & MAHE Bengaluru campus photos), complete with a full-screen lightbox viewer.
6. **Connect** (`/connect`) — Direct channels, interactive message composer, and animated closing section.

## Updating Content & Assets

All portfolio content and links are centralized in [`src/data/portfolio.ts`](src/data/portfolio.ts):

- **Contact & Social Links**: Populate `profile.email`, `profile.links.linkedin`, `profile.links.github`, and `profile.resumePdf`.
- **Portrait**: Replace `assets-src/portrait.jpg` and run `npm run images`.
- **Gallery Media**: Add images under `public/assets/gallery/certificates/`, `public/assets/gallery/achievements/`, or `public/assets/gallery/team/` and add entries to `galleryItems`.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```
