# ARCHITECTURE.md — System & Component Architecture

> **AR-RAJI International Madrasah Website**  
> Documentation for System Architecture, Component Design, Styling Tokens, and JavaScript State Lifecycle.

---

## 1. Architectural Philosophy

The site follows the **Zero-Build Vanilla Architecture** principle:
- **Maximum Reliability:** Zero compilation steps, zero node module build issues, no bundler overhead (Webpack/Vite/Babel).
- **Instant Deployment:** The repository is directly deployable to any static host (Vercel, Netlify, GitHub Pages, or a simple Apache/Nginx web server).
- **Blazing Fast Performance:** Initial paint occurs immediately without JS bundle hydration delays.

```mermaid
graph TD
    A[Client Browser] -->|HTTP Request| B[Server / Static Host]
    B -->|index.html| A
    A -->|Fetches style.css| C[Design System & Responsive Layout]
    A -->|Fetches script.js| D[Vanilla JS Interactive Modules]
    A -->|Fetches Teachers/ & Media| E[Static Assets & Images]
```

---

## 2. Page Sections Anatomy (`index.html`)

The single-page landing layout is divided into 16 distinct functional sections:

| # | Section ID | Name | Role & Purpose |
| :--- | :--- | :--- | :--- |
| **01** | `.top-bar` | Top Contact Bar | Hotline, phone, email, and social media links. |
| **02** | `#mainHeader` | Main Header & Navbar | Madrasah logo, navigation items, registration CTA, mobile hamburger. |
| **03** | `.news-ticker-bar` | Live Notice Marquee | Scrolling admissions announcement ticker. |
| **04** | `#home` | Hero Section | Main tagline, call-to-action buttons, key benefit pills, stats grid. |
| **05** | `#admission-notice` | Admission Banner Card | High-visibility admission announcement and contact hotline. |
| **06** | `#features` | Institutional Features | Curriculum, spoken English, safety, and faculty strengths. |
| **07** | `#courses` | Department Cards | 6 Academic departments (Hifz, Noorani, General, IT, Kitab, Pre-school). |
| **08** | `#about` | Philosophy & Vision | Message from the managing board, vision & values. |
| **09** | `.faq-section` | FAQ Accordion | Common questions regarding admissions, curriculum, and hostel facilities. |
| **10** | `#teachers` | Faculty Grid (16 Teachers) | Filterable teacher cards with designations, degrees, and portrait photos. |
| **11** | `#gallery` | Photo Gallery | 6-item dynamic CSS grid featuring classrooms, labs, and activities. |
| **12** | `#contact` | Contact & Map | Physical address, hotlines, emails, and an interactive query form. |
| **13** | `.testimonials-section`| Parent Testimonials | Feedback from guardians and well-wishers. |
| **14** | `#admissionModal` | Registration Modal | Interactive popup with pre-selected department dropdown. |
| **15** | `#videoModal` | Video Modal | Campus animation & introductory video player. |
| **16** | `.main-footer` | Site Footer | Institutional links, social links, and mandatory developer credit. |

---

## 3. Styling Architecture & Design Tokens (`style.css`)

### Color System
- **Primary Green:** `--primary-green` (`#0c5a41`) — Represents dignity, Islamic heritage, and growth.
- **Deep Emerald:** `--primary-green-dark` (`#07402e`) — Used for top bar, hero accents, and headings.
- **Royal Gold:** `--accent-gold` (`#c59b27`) — Used for badges, borders, icons, and focus rings.
- **Ivory Cream:** `--bg-main` (`#f8f6f0`) and `--bg-alt` (`#f1ede4`) — Warm light backgrounds that eliminate eye strain.
- **Typography:**
  - `Hind Siliguri` (Google Fonts): Primary Bangla typeface with clear legibility.
  - `Plus Jakarta Sans`: Modern English numeral and Latin character rendering.
  - `Amiri`: Traditional Arabic script rendering for Arabic titles.

---

## 4. JavaScript Modules & State Lifecycle (`script.js`)

All interactive functionality is scoped under `document.addEventListener('DOMContentLoaded', ...)`:

```mermaid
graph LR
    DOMContentLoaded --> InitMenu[1. Mobile Menu Drawer]
    DOMContentLoaded --> InitFAQ[2. FAQ Accordion Logic]
    DOMContentLoaded --> InitFilter[3. Teacher Category Filtering]
    DOMContentLoaded --> InitCounters[4. Animated Number Counters]
    DOMContentLoaded --> InitModals[5. Admission & Video Modals]
    DOMContentLoaded --> InitSmooth[6. Smooth Scroll Anchors]
```

### 1. Teacher Category Filter Module:
```javascript
// Each card supports space-separated categories in data-category
const categories = (card.getAttribute('data-category') || '').split(' ');
if (filter === 'all' || categories.includes(filter)) {
    card.style.display = 'flex';
    card.style.animation = 'fadeIn 0.35s ease forwards';
} else {
    card.style.display = 'none';
}
```

### 2. Modal Controller:
- `openAdmissionModal(courseName)`: Opens registration modal and pre-fills the `#appliedCourse` dropdown.
- `closeAdmissionModal()`: Closes modal and resets state.
- `openVideoModal()` / `closeVideoModal()`: Controls intro video playback.

---

## 5. Guidelines for Future AI Extensions

1. **Adding New Teachers:**
   - Place image in `Teachers/<filename>.jpeg`.
   - Add `.teacher-card` inside `.teachers-grid` with appropriate `data-category="admin | islamic | general | noorani"`.
   - Set avatar image with `loading="lazy"`.
2. **Modifying Color Palette:**
   - Update `:root` variables in `style.css`. Avoid hardcoding hex codes in individual selectors.
3. **Adding New Sections:**
   - Follow semantic `<section class="section ...">` pattern with standard `.section-header` and `.container`.
