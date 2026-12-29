# Jeremy Reid: portfolio

Next.js site with a hero character that looks wherever the cursor goes.

```bash
npm install
npm run dev     # http://localhost:3002
npm test        # checks the cursor-tracking maths
```

## Deploy

Import the repo in Vercel. It detects Next.js; no settings or environment
variables are needed.

## Editing

- Hero text, links and the "Building right now" list: `app/page.js`
  (tagline: `components/Hero.jsx`)
- Colours: `app/globals.css`

## How the hero works

`components/Character.jsx` draws one cut-out image, `public/hero/jeremy.webp`,
with a small WebGL shader that turns the head and eyes toward the cursor and
blinks. `components/gaze.mjs` holds the easing. Visitors without WebGL, or who
prefer reduced motion, get the still image.

If you replace the image, keep it 1050x1020 and update the head and eye
positions at the top of the shader.
