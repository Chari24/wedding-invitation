# Sinhala Wedding Invitation

A mobile-friendly Sinhala wedding invitation built with React, TypeScript, and Vite.

## Run locally

Install dependencies and start the development server:

```bash
npm ci
npm run dev
```

Vite prints the local URL in the terminal.

## Build

```bash
npm run build
npm run preview
```

The production build is written to `dist/`.

## Deploy

The included `netlify.toml` configures Netlify to run `npm run build` and publish `dist/`.

## RSVP and admin dashboard

The RSVP form and admin dashboard are client-side demo features. They do not securely store submissions, and the dashboard is not protected by server-side authentication. Do not use them to collect or manage private guest information.
