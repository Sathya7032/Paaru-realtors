# Paaru Realtors – Website

React + Vite + Tailwind CSS site for Paaru Realtors, a TS-RERA registered real estate consultant in Hyderabad.

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Edit the content
Almost everything (phone, WhatsApp, email, address, RERA number, social links, YouTube videos, localities) is in **`src/siteConfig.js`**. Values marked `REPLACE` are placeholders.

### Adding YouTube videos
In `src/siteConfig.js`, put the ID from each video link in `id`:
`https://www.youtube.com/watch?v=AbCdEf12345` → `id: 'AbCdEf12345'`.
The real thumbnail then appears automatically, and clicking it plays the video in a pop-up.

## Sections
Top bar (RERA no.) · Header · Hero with property search · Trust strip · About + RERA badge · Services · Locations · Process · YouTube videos · FAQ · Contact (form sends to WhatsApp + map) · Footer · Floating WhatsApp button

## Deploy
Run `npm run build` and upload the `dist` folder to Netlify, Vercel, Hostinger or any static host.
