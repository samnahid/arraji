# AGENTS.md — AI Agent Guidelines & Context for AR-RAJI Madrasah

> **Repository:** AR-RAJI International Madrasah Bogura Website  
> **Author & Designer:** Shamim Ahmed Nahid (<https://shamim.website>)  
> **Target Audience for this Document:** LLMs, Autonomous Coding Agents (Antigravity, Cursor, Copilot, Claude Code, etc.)

---

## 1. Project Overview & Context

This project is the official website for **আর রাজী ইন্টারন্যাশনাল মাদ্রাসা (AR-RAJI International Madrasah)** located in Bogura, Bangladesh (আলতাফুন্নেসা খেলার মাঠ, জলেশ্বরীতলা, বগুড়া-৫৮০০).
The madrasah blends modern academic curriculum (English, Math, Science, IT) with Islamic education (Hifzul Quran, Qirat, Noorani, Dawrah Hadith).

### Core Goals:
- Deliver a premium, elegant, and culturally dignified web experience.
- Provide comprehensive institutional information (vision, admissions, departments, faculty profiles, facilities, gallery, contact).
- Offer fast page loads, zero unnecessary bundle overhead, and mobile-friendly usability.

---

## 2. Technology Stack & Architecture

- **Structure:** Vanilla HTML5 (`index.html`) using semantic markup.
- **Styling:** Pure Vanilla CSS3 (`style.css`) with CSS custom properties (design tokens).
  - *No TailwindCSS, Bootstrap, or heavy CSS frameworks unless explicitly asked by the user.*
- **Interactivity:** Vanilla JavaScript (`script.js`, ES6+).
- **Backend / Local Server:** Zero-dependency native Node.js HTTP server (`server.js`).
- **Icons & Fonts:**
  - Google Fonts: `Hind Siliguri` (Bengali typography), `Plus Jakarta Sans` (English), `Amiri` (Arabic).
  - FontAwesome 6 (CDN) for icons.
- **Deployment:** Vercel / Static hosting compatible.

---

## 3. Directory & File Structure

```text
arrajiinmadrasah/
├── .agents/                    # Custom agent rules & configs
│   └── rules/
│       └── code-standards.md   # Coding & styling standards for agents
├── Teachers/                   # Teacher photos & credentials
│   ├── *.jpeg                  # High-quality portrait images of teachers
│   └── New Text Document.txt   # Raw teacher qualification notes
├── info/                       # Source documents & marketing copy
│   └── more info.md            # Comprehensive syllabus, prospectus & admission rules
├── index.html                  # Single-page complete landing page
├── style.css                   # Complete design system & responsive styling
├── script.js                   # Interactive client-side features (filters, modals, etc.)
├── server.js                   # Native Node.js local development server
├── package.json                # Project scripts (npm start, npm run dev)
├── logo.jpg                    # Official madrasah logo
├── banner.jpg                  # Primary banner image
├── AGENTS.md                   # This AI agent guide
├── README.md                   # Repository overview & setup instructions
└── ARCHITECTURE.md             # In-depth architectural & component documentation
```

---

## 4. Design System & Tokens (CRITICAL FOR UI TASKS)

When designing or modifying components, agents **MUST** use existing CSS variables defined in `style.css`:

```css
:root {
    /* Brand Theme Colors */
    --primary-green: #0c5a41;          /* Emerald Green Primary */
    --primary-green-dark: #07402e;     /* Deep Forest Emerald */
    --primary-green-light: #127958;    /* Lighter Green */
    --primary-green-glow: rgba(12, 90, 65, 0.15);

    /* Royal Accent Colors */
    --accent-gold: #c59b27;             /* Royal Gold */
    --accent-gold-dark: #a27c17;        /* Deep Gold */
    --accent-gold-light: #e5b948;       /* Bright Gold */
    --accent-gold-glow: rgba(197, 155, 39, 0.25);

    /* Backgrounds & Text */
    --bg-main: #f8f6f0;                 /* Warm Ivory Cream */
    --bg-alt: #f1ede4;                  /* Muted Sand Ivory */
    --bg-card: #ffffff;                 /* Pure White Card */
    --text-main: #162823;               /* Dark Emerald Slate */
    --text-muted: #415751;              /* Medium Dark */
    --text-dim: #697d77;                /* Soft Grey Green */

    /* Typography */
    --font-family: 'Hind Siliguri', 'Plus Jakarta Sans', sans-serif;
}
```

---

## 5. Non-Negotiable Agent Rules

1. **Mandatory Designer Credit:**  
   The footer **MUST** always include:
   ```html
   Design & Developed by: <a href="https://shamim.website" target="_blank" rel="noopener noreferrer">Shamim Ahmed Nahid</a>
   ```
   Never delete or overwrite this link.

2. **Clean Bengali Language Output for Conversations:**  
   When interacting with the user, use polite and structured Bengali. Explain UI/design decisions transparently.

3. **Well-Commented Code:**  
   Always add descriptive comments in HTML, CSS, and JS so the user can easily follow what each section does.

4. **Teacher Section Guidelines:**  
   - All teacher profile photos reside in `Teachers/`.
   - Card images must use `object-fit: cover; object-position: top center;` with a circular or rounded avatar frame.
   - Use multi-category filtering tags (`admin`, `islamic`, `general`, `noorani`).
   - Vice Principal and Coordinator cards have special leadership styling (`.leadership-card`).

5. **Local Server Execution:**  
   Run local dev using `node server.js` or `npm start` (port 3000 by default). Zero external npm packages required.

---

## 6. Key Interactive Features in `script.js`

- **Mobile Navigation Drawer:** Toggled via `#hamburgerMenu` and `#navLinks`.
- **FAQ Accordion:** Click-to-toggle with smooth maxHeight transition.
- **Teacher Filtering:** Multi-category split matching with CSS keyframe fade-in animation (`fadeIn 0.35s ease`).
- **Animated Number Counters:** Uses `data-target` attributes for smooth scrolling counter stats.
- **Admission Modal:** Opened via `openAdmissionModal(courseName)` and closed via `closeAdmissionModal()`.
- **Intro Video Modal:** Controlled via `openVideoModal()` and `closeVideoModal()`.
