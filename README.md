# parcellscope website

The public front page for parcellscope, served by GitHub Pages at
**https://parcellscope.com** (custom domain, set by the `CNAME` file; DNS at Cloudflare).

It describes the app for visitors and sends them to the app's sign-in page with
**Access App**, which opens `https://app.parcellscope.com/` in a new tab. It holds no participant data and
nothing about how the app works behind the scenes. The app's own code lives in a separate,
private repository.

| File | What it is |
|---|---|
| `index.html` | the page: all text and the links |
| `contact.html` | Contact page: request a demo, ask a question, working together (`?topic=demo` opens it on the demo choice). The form posts to `https://app.parcellscope.com/api/contact`; admins read the messages in the app's Access tab |
| `request-access.html` | How to ask for an account; its buttons open the app's own form at `https://app.parcellscope.com/request-access` (the password goes only to the app). An admin approves in the app's Access tab |
| `site.css` | colours, fonts and layout (phone to wide monitor) |
| `brain.js` | the rotating 3D brain in the top section; drag to turn it, double-click to reset |
| `site.js` | the "How easy it is" demo: four steps that play in turn; clicking a step pauses it |
| `designs/admin-access.html` | clickable design of the app's admin **Access requests** tab, with made-up example requests; `designs/ACCESS_REQUESTS.md` describes it; it is now built in the app |
| `designs/` | two alternative looks of the same page, for comparison: `b-editorial.html` (journal style) and `c-bento.html` (dark tiles); not linked from the main page |
| `favicon.svg` | the browser-tab icon |
| `.nojekyll` | tells GitHub Pages to serve the files as they are |
| `CNAME` | the custom domain, `parcellscope.com`; deleting it takes the site back to the github.io address |

The look (since 2026-12-28) is "Journal", taken from design B: cream paper, near-black ink, thin
rules and a deep-teal accent (rust, green, gold and plum for data), Newsreader serif headings over
Inter, IBM Plex Mono for the specialist detail. Colours are set once at the top of `site.css`;
`brain.js` takes the brain's colours from there.
(It replaced the dark "Observatory" look of 2026-12-14.)

The page tells one story, top to bottom: what the app is, where the time goes (the usual way vs.
parcellscope, job by job), what it does (five steps, each with a "For specialists" fold-out), the
questions it answers, a four-step demo, why the results can be trusted, and use on any device.
No figures about time saved are given: the saving is shown by comparison, not invented numbers.

Plain static files with no build step. A change pushed to `main` is live a minute or two later.

**Access App** appears only in the header of each page (`index.html`, `contact.html`,
`request-access.html`), opening `https://app.parcellscope.com/` in a new tab; change the address there.
Elsewhere the calls to action are **Request a demo** (to `contact.html?topic=demo`) and **Request access**.

The brain shape comes from FSL's MNI152 1 mm template (every surface voxel) and the
Harvard-Oxford subcortical atlas (thalamus, caudate, putamen, pallidum, hippocampus,
amygdala, accumbens), stored in `brain.js` as whole-millimetre coordinates. These are public
standard templates, credited in the page footer.
