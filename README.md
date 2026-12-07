# Dr. Roshal Mariya — Dental Clinic Website

A static, dependency-free implementation of the Thermodrain dental design system,
branded throughout as **Dr. Roshal Mariya**.

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `about.html` | About Us |
| `services.html` | Services listing |
| `service-single.html` | Service detail (Root Canal Therapy) |
| `dentists.html` | Our dentists |
| `dentist-single.html` | Dentist profile (Dr. Roshal Mariya) |
| `blog.html` | Blog listing |
| `blog-single.html` | Blog post |
| `appointment.html` | Make an appointment |
| `contact.html` | Contact |

## Running it

No build step. Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8000
```

Deploys as-is to GitHub Pages, Netlify, Vercel or any static host.

## Structure

```
assets/
  css/style.css   design tokens, components, responsive rules, motion
  js/main.js      interaction + animation layer (vanilla, ~9 KB)
  img/            39 optimised JPEGs extracted from the source design (2.4 MB total)
```

## Design tokens

| Token | Value |
|---|---|
| Cream background | `#FEF9EF` |
| Beige section | `#F3EFE5` |
| Ink / dark sections | `#1F1F21` |
| Terracotta accent | `#C2714D` |
| Navy (doctor name) | `#22475C` |
| Lavender contact band | `#EBD1FF` |
| Display face | Playfair Display |
| Text face | Plus Jakarta Sans |

## Animation

All motion is CSS-driven and orchestrated by `assets/js/main.js`:

1. **Intro sequence** — header drop-in, line-by-line mask reveal of the hero headline, staggered fade-up of copy and CTA, clip-path wipe on the hero image.
2. **Scroll reveals** — an `IntersectionObserver` drives `[data-reveal]` (`up` / `fade` / `left` / `right` / `zoom`) and `[data-reveal-img]` clip wipes. `[data-stagger="90"]` auto-delays direct children.
3. **Word-mask headings** — `[data-split]` splits a heading into per-word masks that rise in sequence, preserving inline `<em>` accents.
4. **Parallax** — `[data-parallax="0.09"]` on the hero image, the benefits backdrop and the floating CTA cards, on `requestAnimationFrame`.
5. **Sticky header** — blurs and shrinks past 20 px, hides on scroll-down past 420 px, returns on scroll-up.
6. **Scroll progress bar** at the top of every page.
7. **Count-up statistics** with decimal support, fired once on entry.
8. **Accordions** — testimonials (exclusive) and the About values list (independent), height-animated and `aria-expanded` wired.
9. **Seamless marquee** — the contact band clones itself to fill the viewport and pauses on hover.
10. **Hover choreography** — buttons fill from the bottom with a rotating arrow, service rows sweep terracotta behind the label while the photo zooms, cards lift, footer links indent.
11. **Magnetic buttons** — `[data-magnetic]` CTAs lean toward the cursor (pointer devices only).
12. **Floating CTA cards**, slide-in mobile menu, animated burger, and a back-to-top button past 700 px.

`prefers-reduced-motion: reduce` disables every one of the above and shows all content in its final state.

## Notes on content

- The forms are front-end only (`data-demo`); they show a confirmation note instead of posting. Point them at a handler (Formspree, Netlify Forms, your own endpoint) to go live.
- Homepage statistics (4,500+ patients, 5 years, 20+ treatments, 4.9/5) are **placeholders** standing in for the `xxx` placeholders in the source design — replace with real figures before publishing.
- The team names on `about.html` / `dentists.html` other than Dr. Roshal Mariya come from the source design and are placeholders.
- The clinic address on `dentist-single.html` (456 Maple Avenue, Rivertown, California) is still the template's — replace it with the real address.
- The portrait at `assets/img/dr-roshal-mariya.jpg` is the photo from the supplied design; the lab coat in it is embroidered "Dr. Roshalmaria Thomas". It needs replacing with a photo of Dr. Roshal Mariya.
- Contact details (`dr.roshaldental@gmail.com`, `+91 80971 21972`) are carried over from the design.
