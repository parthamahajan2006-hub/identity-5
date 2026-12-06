# IDENTITY 5.0 — MY DIGITAL PRESENCE

A futuristic editorial portfolio website for a 5-student college group project exploring human identity, creative & technical portfolios, and how **Cloud Computing**, **Internet of Things (IoT)**, and **Artificial Intelligence (AI)** shape everyday life.

## Running Locally

```bash
cd identity-5
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

## Editing the 5 Student Profiles (Single File)

All student names, portrait photos, introductions, skills, hobbies, achievements, projects, ambitions, and academic metadata live in **one centralized file**:

- `src/data/siteContent.ts`

Replace any `[EDIT: ...]` placeholder with your team's real details, and place your photos in `public/assets/` (updating the `avatar` / `image` paths in `src/data/siteContent.ts`).

## WordPress / Wix Recreation

See [`WORDPRESS_WIX_GUIDE.md`](./WORDPRESS_WIX_GUIDE.md) for a complete section-by-section guide to reproducing this site in WordPress or Wix.
