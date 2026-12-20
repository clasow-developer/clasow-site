# clasow-site

The public site of **Clasow**: https://clasow.com

| Page | URL |
|---|---|
| Home | `/` |
| Clasow Android | `/android/` |
| Clasow Print | `/print/` |
| Stories | `/stories/` |
| Robo Expo 2026, the Memory Wall | `/events/robo-expo-2026/` |
| About | `/about/` |
| Feedback | `/feedback/` |
| Contact us | `/contact/` |
| Privacy Policy | `/privacy/` |
| Delete your account | `/delete-account/` |

Static HTML, no build step. Served by GitHub Pages from `main`, so a push to `main` publishes.
The privacy policy and deletion pages are required by Google Play.

- The look is in `assets/site.css`, the menu in `assets/site.js`. The top bar and footer are repeated in every page: change one, change all.
- The Feedback page posts to the `site-feedback` function of the Clasow Print Supabase project. Its code is in the `clasow-print` repository. What it stores is listed in the privacy policy: change both together.
- A new story: copy `stories/_story-template.html` to `stories/<name>/index.html`, then add its card on top in `stories/index.html`.
