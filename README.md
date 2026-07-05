# Kaveenkumar I — Personal Portfolio

A responsive, single-page portfolio built with plain HTML, CSS and JavaScript (no build step, no dependencies).

## Folder structure

```
portfolio/
├── index.html          # All page content and structure
├── css/
│   └── style.css       # Theme tokens, layout, components, animations, responsive rules
├── js/
│   └── script.js       # Loader, theme toggle, nav, typing effect, scroll reveal, counters, form
└── assets/
    └── images/
        ├── profile-desk.jpg        # Hero image
        └── profile-formal-sm.jpg   # About section image
```

## How to view it
Just open `index.html` in any browser — no server or build tools required.
To test locally with a server: `python3 -m http.server 8000` from this folder, then visit `http://localhost:8000`.

## Things to double-check / personalize before publishing
- **LinkedIn URL**: your resume listed "linkedin.com/in/Kaveen kumar" without a valid link slug. I left the LinkedIn buttons pointing to `#` — search `id="linkedinRow"` in `index.html` and the two LinkedIn `<a>` tags in the nav/footer, and replace `href="#"` with your real profile URL (e.g. `https://www.linkedin.com/in/your-actual-handle`).
- **GitHub project links**: your GitHub profile currently shows 2 public repositories, not one per project listed on your resume. All "View on GitHub" buttons currently point to your profile (`https://github.com/kaveenkumar2004`) — once you push each project to its own repo, update the individual `href` values in the Projects section for direct links.
- **Contact form**: the form is front-end only (no backend), so submissions currently just show a thank-you message and don't actually send an email. To make it functional, connect it to a service like Formspree, EmailJS, or your own backend endpoint.
- **Resume PDF**: no downloadable resume file was linked — add one under `assets/` and link it from the Hero or Contact section if you'd like a "Download Resume" button.

## Customizing
- Colors, fonts and spacing are controlled by CSS variables at the top of `css/style.css` (`:root` and `[data-theme="light"]`).
- Section content lives directly in `index.html`, grouped by `<section id="...">` blocks matching the nav links.
