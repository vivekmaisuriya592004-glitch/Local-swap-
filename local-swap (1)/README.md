# Local Swap — Neighborhood Second-Hand & Swap Marketplace

A full-stack web app where people can sell or swap used items with others nearby.
**The homepage design is based on the Figma layout you created, merged into the real
working app** — so what you see running is the actual designed UI wired to live search,
real listings, and real authentication, not a placeholder mockup.

## Tech Stack
- **Frontend:** React (Vite) + Tailwind CSS + React Router + Axios
- **Fonts:** Fraunces (display/headings) + Inter (body) — loaded via Google Fonts
- **Backend:** Node.js + Express + JWT auth + Multer (image uploads)
- **Database:** A simple JSON file (`server/data.json`), auto-created on first run —
  no database server or native modules to install
- **Location search:** Browser Geolocation API + Haversine distance calculation

This has been fully tested end-to-end (signup, login, posting, browsing, filtering by
category, geolocation search, contacting a poster, marking items as swapped) and both
the backend and frontend build/run cleanly.

---

## Prerequisites
- **Node.js 18+** installed (check with `node -v`)
- **VS Code** (or any editor)
- Two terminal windows/tabs (one for backend, one for frontend)

---

## 1. Backend Setup

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

You should see: `Local Swap API running on http://localhost:5000`

A `data.json` file and an `uploads/` folder are created automatically on first signup/post.

---

## 2. Frontend Setup

Open a **new terminal**:

```bash
cd client
npm install
npm run dev
```

Open the URL it prints — usually **http://localhost:5173**

---

## 3. Using the App

1. Go to `http://localhost:5173`
2. Click **Sign Up** and create an account
3. Click **Post an Item** → add something to sell or swap, with a category, city, optional photo
4. Go back to **Browse** — your item appears in the listings grid, filterable by category chips
5. Click **📍 Use my current location instead** to test geolocation-based "near me" search
6. Log in as a different account to test messaging a poster — check the **backend terminal**,
   since without SMTP configured, "emails" print there instead of being sent

---

## Design Notes
- Color palette: deep forest green (`#1B4332`) primary, with `#2D6A4F`, `#52B788`, `#95D5B2`,
  `#D8F3DC` as supporting tones, matching the Figma homepage design
- Headings use **Fraunces** (serif, elegant), body text uses **Inter**
- Item cards, hero search bar, filter chips, and "How it works" section all match the
  Figma layout — adapted for real functionality (e.g., city is a free-text search instead
  of a fixed dropdown, since real listings can be in any city)
- One deliberate change from the original Figma copy: the hero text no longer mentions
  "doorstep delivery," since that's not a feature the backend implements — copy was adjusted
  to accurately describe what the app actually does (message the poster, arrange pickup
  yourselves). Worth mentioning to your mentor if the Figma version still says "delivery."

## Project Structure

```
local-swap/
├── server/                  # Express backend
│   ├── src/
│   │   ├── routes/
│   │   │   ├── auth.js      # signup / login
│   │   │   └── items.js     # create / browse / search / contact listings
│   │   ├── middleware/
│   │   │   ├── auth.js      # JWT verification
│   │   │   └── upload.js    # image upload handling (Multer)
│   │   ├── utils/
│   │   │   ├── distance.js  # Haversine "nearby" calculation
│   │   │   └── mailer.js    # sends (or logs) contact-request emails
│   │   ├── db.js             # tiny JSON-file data store
│   │   └── index.js          # server entry point
│   ├── uploads/               # uploaded item photos land here
│   └── .env.example
└── client/                   # React frontend
    └── src/
        ├── pages/             # Home, Login, Signup, PostItem, ItemDetail, MyListings
        ├── components/        # Navbar, Footer, ItemCard
        ├── context/           # AuthContext (login state)
        ├── utils/             # timeAgo helper
        └── api/axios.js       # pre-configured API client
```

## API Endpoints

| Method | Endpoint | Auth required | Purpose |
|---|---|---|---|
| POST | `/api/auth/signup` | No | Create account |
| POST | `/api/auth/login` | No | Log in, get JWT |
| GET | `/api/items` | No | Browse/search (filters: city, category, type, lat, lng, radiusKm) |
| GET | `/api/items/mine` | Yes | Get the logged-in user's own listings |
| GET | `/api/items/:id` | No | View one listing |
| POST | `/api/items` | Yes | Create a listing (multipart form with photo) |
| PATCH | `/api/items/:id/status` | Yes (owner only) | Mark a listing as swapped |
| POST | `/api/items/:id/contact` | Yes | Send an interest message to the poster |

## Security Features
- Passwords hashed with **bcrypt**
- **JWT** tokens, 7-day expiry
- **express-validator** sanitizes form inputs server-side
- **express-rate-limit** on auth routes
- File upload restricted to image types only, 5 MB max
- `npm audit`: **0 vulnerabilities** on backend production dependencies

> Frontend's dev-only dependency chain (`vite`/`esbuild`) has one moderate advisory that
> only affects the local dev server, not the production build. Optional fix:
> `npm audit fix --force` inside `client/`.

## Going to Production
- Swap the JSON file → **PostgreSQL + PostGIS** with an ORM like Prisma
- Swap local disk uploads → **Cloudinary**
- Deploy frontend to **Vercel**, backend to **Render**, database to **Neon/Supabase**
- Remember to update `client/src/api/axios.js` baseURL to your live backend URL after deploying

## Troubleshooting
- **"Could not load listings"** → make sure the backend (`npm run dev` inside `server/`) is running
- **Images not showing** → confirm `server/uploads` exists (auto-created on first upload)
- **Port already in use** → change `PORT` in `server/.env`, update proxy in `client/vite.config.js`
