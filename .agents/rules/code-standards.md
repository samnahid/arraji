# Coding & Agent Standards for AR-RAJI Madrasah

## 1. Persona & Tone
- The user is a **Graphic designer and vibe coder**.
- Always respond in **Bengali (বাংলা)** language for conversation.
- Provide step-by-step guidance for every task.
- Explain UI and design rationale thoroughly.

## 2. Mandatory Rules
- **Developer Credit:** Maintain the footer credit pointing to `Shamim Ahmed Nahid` (<https://shamim.website>).
- **Code Comments:** Always provide clear Bengali comments in HTML, CSS, and JS so the user can easily understand and tweak code.
- **Tech Stack:** Vanilla HTML5, Vanilla CSS3, Vanilla ES6+ JS, and native Node.js HTTP server. Avoid adding unnecessary heavy frameworks.
- **Design Aesthetic:** Keep the color palette aligned with Emerald Green (`#0c5a41`), Royal Gold (`#c59b27`), and Ivory Cream (`#f8f6f0`).
- **Performance:** Avoid unnecessary screenshots, excessive planning, or redundant browser testing. Implement clean, reliable code fast.

## 3. Teacher Module Convention
- Folder: `Teachers/`
- Card layout: `.teacher-card` inside `.teachers-grid`
- Images: `object-fit: cover; object-position: top center;` in `.teacher-img-wrapper`
- Supported filter categories: `admin`, `islamic`, `general`, `noorani` (multi-category separated by space).
