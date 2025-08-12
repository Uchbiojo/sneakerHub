# SneakerHub - React + Vite + Tailwind (Demo)

This is a demo e-commerce starter app built for exam submission. It includes:
- React + Vite
- Tailwind CSS
- React Router (multi-page)
- Cart with localStorage persistence
- Demo checkout form
- Responsive layout

## How to run locally

1. Ensure you have Node.js (18+) and npm installed.
2. In this project folder run:
   ```bash
   npm install
   ```
3. Build Tailwind CSS (the postinstall script runs it automatically, or run manually):
   ```bash
   npx tailwindcss -i src/index.css -o src/tailwind-output.css --watch
   ```
   NOTE: Vite will import `src/index.css` which uses Tailwind directives.
4. Start dev server:
   ```bash
   npm run dev
   ```
5. Open the URL shown by Vite (usually http://localhost:5173).

## Replacing product images

Product images are stored in `src/assets/`. To use your real images:
- Replace the jpg files in `src/assets/` with your images (same filenames), OR
- Edit `src/data/products.js` to point to other paths or external URLs.

## What I added

- Tailwind CSS setup (config + postcss)
- Demo checkout page with form and client-side "order placed" simulation
- Packaged assets and small placeholder images (you can replace them)
- Clear README with run instructions

If you want, I can:
- Zip the project for download (done),
- Replace placeholders with images you upload here (upload them and I'll swap them into the zip),
- Convert layout to CSS modules or add tests.

