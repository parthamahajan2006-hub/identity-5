# IDENTITY 5.0 — WordPress & Wix Recreation Guide

Since this project was built as a local React + TypeScript + Vite web application (no live WordPress or Wix CMS instance is connected in this environment), this guide provides everything your team needs to reproduce **IDENTITY 5.0 — MY DIGITAL PRESENCE** in WordPress (Elementor / Gutenberg) or Wix Studio / Wix Editor.

---

## 1. Visual Design System (Copy Into Your Theme / Site Styles)

- **Background Primary:** `#050507` (Deep Void Black)
- **Background Secondary / Cards:** `#0B0C10` (Charcoal) with `1px solid rgba(255,255,255,0.08)` border
- **Primary Accent (Electric Blue):** `#2563EB` / `#38BDF8`
- **Highlight Accent (Acid Lime):** `#C4F82A`
- **Text Primary:** `#F8FAFC` (White)
- **Text Muted:** `#94A3B8` (Slate)
- **Fonts:**
  - Display Headings: **Syne** (Bold / ExtraBold)
  - Body Copy: **Space Grotesk**
  - Labels / Badges / Coordinates: **JetBrains Mono**

---

## 2. Recommended Page Structure

You can build this either as a **single-page scrolling experience with anchor links** (matching the React app) or as **multi-page navigation** with the following 7 menu items:
1. **Home / Overview** (`#hero`)
2. **Meet The Five** (`#meet-the-five`) + 5 individual sub-pages or Lightbox popups
3. **Our Digital Portfolios** (`#portfolios`)
4. **Life Beyond The Screen** (`#beyond-screen`)
5. **Technology in Everyday Life** (`#tech-in-life` — Cloud, IoT, AI)
6. **Our Digital Footprint** (`#footprint`)
7. **Our Future** (`#future`)

---

## 3. Section-by-Section Content & Setup

### Section 1: Cinematic Introduction (Optional Welcome Strip / Preloader)
- **Title:** `IDENTITY 5.0`
- **Tagline:** `THE HUMAN BEHIND THE DIGITAL WORLD.`
- **Sub-tagline:** `Five identities. Infinite possibilities.`
- **Button:** `ENTER THE EXPERIENCE` (scrolls smoothly to Hero section).
- *Wix Tip:* Use a full-viewport (`100vh`) Welcome Section with a dark gradient background and a button linked to the `#hero` anchor.
- *WordPress Tip:* Use a full-height Cover Block or Elementor Hero container at the top of the Home page.

### Section 2: Hero ("WE EXIST IN TWO WORLDS.")
- **Heading:** `WE EXIST IN TWO WORLDS.`
- **Supporting Text:** `One is the world we live in. The other is the digital world we create.`
- **Visual:** Place a 5-node diagram or 5 circular avatar badges arranged around a `5.0 CORE` graphic. Link each badge to that student's profile section or sub-page.

### Section 3: Meet The Five
- Create a **5-column grid** (stacks to 1–2 columns on mobile/tablet).
- Each card includes:
  - Student Code (`ID-01` to `ID-05`)
  - Portrait Photo (`4:5` aspect ratio)
  - Student Name & Role
  - Short Introduction
  - Button: `Open Profile` → opens a **Wix Lightbox** / **WordPress Popup** (or dedicated profile page) containing:
    - Full Intro, Skills (tags), Interests, Hobbies, Achievements, Personal Ambition, and Individual Projects.

### Section 4: Our Digital Portfolios
- Use a **Tabs** or **Filterable Gallery** widget with categories: `All`, `Academic`, `Technical`, `Creative`.
- Each project card includes: Image, Category badge, Status badge (`Concept`, `In Progress`, or `Academic Demo`), Title, Short Description, and Tech Stack tags.

### Section 5: Life Beyond The Screen
- Use a **Masonry / Bento Image Grid** (6 tiles):
  1. Photography
  2. Music
  3. Sports
  4. Gaming
  5. Reading
  6. Creativity
- Apply a dark bottom gradient overlay on each image so white text remains readable.

### Section 6: Technology in Everyday Life (Core Assignment Section)
- Add a **3-Tab Container**:
  - **Tab A — Cloud Computing:** Include the simple explanation, everyday examples (Google Drive, streaming, online learning), benefits, challenges, and the scenario: *"Imagine creating a college presentation on your laptop, saving it to Google Drive and continuing to edit it from your phone."* Add a 4-step horizontal diagram (`Laptop → Cloud Drive → Phone → Team`).
  - **Tab B — Internet of Things (IoT):** Explain smartwatches, smart lights, connected appliances, and security cameras. Add an interactive toggle/accordion or embed an HTML widget if demonstrating simulated controls, with a clear note that it is a simulation.
  - **Tab C — Artificial Intelligence (AI):** Explain study tools, recommendations, voice assistants, translation, and image generation. Include the scenario: *"AI helps us understand difficult topics, organize notes, generate ideas and improve our productivity."*

### Section 7: Our Digital Footprint
- Create a **6-step horizontal flow** with arrows:
  `01 PERSONALITY → 02 INTERESTS → 03 SKILLS → 04 PROJECTS → 05 TECHNOLOGY → 06 FUTURE`

### Section 8: Our Future
- **Heading:** `THE FUTURE IS NOT SOMETHING WE WAIT FOR. IT IS SOMETHING WE BUILD.`
- **Content:** 5 equal cards displaying each student's future ambition quote.

### Section 9: Footer
- **Brand:** `IDENTITY 5.0` / `MY DIGITAL PRESENCE`
- **Credit:** `Created by a team of five students.`
- **Include:** Anchor navigation links + Course Name, Institution, and Semester.

---

## 4. Required Images & Assets Checklist
- `5` Student Portrait Photos (`600×760px` or `4:5` ratio)
- `5` Project Preview Screenshots (`800×500px` or `16:10` ratio)
- `6` Lifestyle / Hobby Photos (`800×600px`)
- Placeholder SVGs are already included in `public/assets/` if you want to preview or export them.
