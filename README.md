# Master Craft Carpentry — Portfolio Website

A premium, full-stack carpentry portfolio website built with **React**, **Express**, and **MongoDB**. Showcase completed furniture projects, accept enquiries, and manage content through a secure admin dashboard.

## Features

- Luxury wood-themed responsive UI (mobile, tablet, desktop)
- Home page with hero carousel, categories, featured projects, testimonials, stats
- Portfolio gallery with category filters, search, lightbox, lazy loading
- Project detail pages with image carousel, WhatsApp enquiry, similar projects
- About, Services, and Contact pages
- Floating WhatsApp button, quote popup, dark/light theme
- Admin dashboard: projects, categories, testimonials, enquiries, analytics
- REST API with JWT auth, file uploads (local or Cloudinary)

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React 18, Vite, Framer Motion       |
| Backend  | Node.js, Express.js                 |
| Database | MongoDB (Mongoose)                  |
| Media    | Local uploads / Cloudinary (optional) |

## Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [MongoDB](https://www.mongodb.com/try/download/community) running locally (or MongoDB Atlas URI)

### 1. Install dependencies

```bash
npm run install:all
```

### 2. Configure environment

Copy environment examples and edit as needed:

```bash
copy server\.env.example server\.env
copy client\.env.example client\.env
```

Edit `server/.env` — at minimum set:

- `MONGODB_URI`
- `JWT_SECRET`
- `BUSINESS_PHONE`, `BUSINESS_WHATSAPP`, `BUSINESS_EMAIL`, `BUSINESS_NAME`

### 3. Seed sample data

```bash
npm run seed
```

Default admin login (change after first login):

- **Email:** `admin@carpentry.com`
- **Password:** `Admin@12345`

### 4. Run development servers

Terminal 1 — API:

```bash
npm run dev:server
```

Terminal 2 — Frontend:

```bash
npm run dev:client
```

- Website: http://localhost:5173
- API: http://localhost:5000
- Admin: http://localhost:5173/admin/login

## Project Structure

```
client/                 React frontend
  src/
    components/         UI components
    pages/              Public & admin pages
    layouts/            Main & admin layouts
    context/            Theme, auth, config
    services/           API client
    styles/             Global CSS

server/                 Express API
  controllers/
  models/
  routes/
  middleware/
  scripts/seed.js       Dummy data seeder
```

## Replacing Placeholder Content

1. **Business details** — Update `server/.env` (`BUSINESS_*` variables).
2. **Projects** — Use Admin → Projects to upload real photos/videos, or run seed after clearing DB.
3. **Images** — Seed uses Unsplash URLs; replace with your uploads via admin panel.
4. **Instagram** — Set `INSTAGRAM_URL` in `.env` and update the Instagram grid link in `Home.jsx`.
5. **Google Maps** — Replace the embed URL in `Contact.jsx` with your workshop location.

## Cloudinary (Optional)

Add to `server/.env`:

```
CLOUDINARY_CLOUD_NAME=your_cloud
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret
```

Without Cloudinary, files are stored in `server/uploads/` and served at `/uploads/`.

## Production Build

```bash
npm run build
```

Serve `client/dist` via nginx or similar, and run the API with `npm start` in `server/`.

## License

Private project — customize for your carpentry business.
