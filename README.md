# Abdullah Parfum

Abdullah Parfum is a JavaScript Next.js application using the App Router. The existing React pages and public brand assets are retained, with Bootstrap providing the existing responsive layout and interactive controls.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available commands

- `npm run dev` starts the development server.
- `npm run build` creates a production build.
- `npm start` serves the production build.
- `npm run lint` runs ESLint.

## Routes

- `/` Home
- `/about` About
- `/products` Product collection
- `/products/al-marsoos`, `/products/aura`, `/products/tuscan-leather` Product details
- `/contact` Contact

MongoDB, authentication, order processing, and other backend features are intentionally not implemented yet.

## Hosting

The existing `firebase.json` is retained from the previous static-site setup and still targets the removed Vite `dist` output. This application has not been configured for Firebase deployment; select and configure a Next.js-compatible host before deploying.
