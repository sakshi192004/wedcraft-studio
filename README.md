# WedCraft Studio — Wedding Invitation Website

A responsive React + Vite wedding invitation demo with:
- Hero invitation, couple story, live countdown, events, gallery and venue
- RSVP form with client-side validation
- Demo RSVP dashboard with CSV export
- Mobile navigation and responsive layouts

## Run locally

1. Install Node.js (LTS).
2. Extract this ZIP.
3. Open the extracted `wedcraft-studio` folder in VS Code.
4. Open Terminal in VS Code and run:

```bash
npm install
npm run dev
```

5. Open the local URL shown by Vite (usually http://localhost:5173).

## Customize the demo

Open `src/App.jsx`:
- Update the `wedding` object for names, date, venue and map link.
- Update the `events` array for ceremony details.
- Replace the `photos` image URLs with the couple's approved photos.
- Change the text in the page sections as needed.

## Important: RSVP storage limitation

This starter demo stores RSVP responses in the current browser's `localStorage`. The Demo admin dashboard only reads responses saved in that same browser. It is **not** a shared cloud database, secure admin system, or production multi-client setup.

Before selling this to real couples, connect a backend/database (for example Firebase or Supabase), add authentication and per-wedding access rules, and test privacy/security. Do not collect real guest personal information using this demo version.

## Notes

- Wedding names, dates, venue and sample photos are fictional/demo content.
- Google Fonts and sample photos load from the internet.
- No background audio file is included; the music button is a visual demo toggle.
