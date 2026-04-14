# 🍛 MumbaiEats.in — Setup & Deployment Guide

## Project Structure

```
MumbaiEats/
├── index.html       ← Homepage (hero, categories, top 10 grids)
├── listing.html     ← Explore page (filter, sort, search)
├── detail.html      ← Restaurant detail page
├── map.html         ← Full map view with sidebar
├── admin.html       ← Top Picks / Trending manager
├── style.css        ← All styles (Tailwind + custom CSS)
├── script.js        ← All JS logic + Google Places API
└── README.md        ← This file
```

---

## ⚡ Quick Start (No API Key Needed)

Just open `index.html` in a browser. The site works fully with **built-in demo data** — no server needed.

---

## 🔑 Adding Your Google API Key

### Step 1: Create a Google Cloud Project
1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Create a new project (e.g. "MumbaiEats")
3. Enable these APIs:
   - **Places API** — restaurant search & details
   - **Maps JavaScript API** — interactive maps
   - **Maps Embed API** — map iframe on detail page
   - **Geocoding API** (optional)

### Step 2: Create an API Key
1. Go to **APIs & Services → Credentials**
2. Click **Create Credentials → API Key**
3. Copy your key

### Step 3: Add the Key
Open `script.js` and replace line 12:
```javascript
// BEFORE
const GOOGLE_API_KEY = "YOUR_GOOGLE_API_KEY_HERE";

// AFTER
const GOOGLE_API_KEY = "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXX";
```

### Step 4: Restrict Your Key (Important!)
In Google Cloud Console:
- Add **HTTP referrers**: `https://mumbaieats.in/*` and `http://localhost/*`
- This prevents key theft

---

## 🌐 Production API Calls (Proxy Setup)

> **Warning:** Direct browser → Google Places API calls expose your key in the network tab.

For production, route API calls through a serverless function:

### Vercel (Recommended)
Create `/api/places.js`:
```javascript
export default async function handler(req, res) {
  const { query } = req.query;
  const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY; // server-side env var
  
  const url = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(query)}&key=${GOOGLE_API_KEY}`;
  
  const response = await fetch(url);
  const data = await response.json();
  
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.json(data);
}
```

Add to `vercel.json`:
```json
{
  "env": {
    "GOOGLE_API_KEY": "@google-api-key"
  }
}
```

Then in Vercel dashboard: Settings → Environment Variables → add `GOOGLE_API_KEY`.

### Netlify
Create `netlify/functions/places.js` (same pattern as above but Netlify Functions format).

---

## 🚀 Deployment

### Vercel
```bash
npm i -g vercel
vercel deploy
```

### Netlify
Drag the `MumbaiEats/` folder to [app.netlify.com/drop](https://app.netlify.com/drop)

### GitHub Pages
1. Push to a GitHub repo
2. Settings → Pages → Deploy from branch `main`
3. Your site: `https://yourusername.github.io/mumbaieats/`

---

## 🎨 Design System

| Token | Value | Use |
|-------|-------|-----|
| `--saffron` | `#FF6B00` | Primary, buttons |
| `--turmeric` | `#F5A623` | Stars, accents |
| `--chili` | `#E8143C` | Trending, chili |
| `--mint` | `#00B894` | Street food, success |
| `--cream` | `#FFF8F0` | Background (light) |
| `--coal` | `#1A1008` | Text, dark surfaces |

**Fonts**: Syne (display/headings) + DM Sans (body)

---

## 📱 Pages Overview

| Page | File | Features |
|------|------|---------|
| Home | `index.html` | Hero search, categories, Top 10 grids, stats, map teaser |
| Explore | `listing.html` | Search, filter by category/area/rating, sort, grid/list toggle, pagination |
| Details | `detail.html` | Restaurant info, map embed, call/directions buttons, similar places |
| Map | `map.html` | Google Maps with markers, sidebar list, category filters, mobile bottom sheet |
| Admin | `admin.html` | Add custom picks (saved to localStorage), trending list |

---

## 🔧 Customisation

### Add more restaurants
Edit `DEMO_DATA` in `script.js`:
```javascript
DEMO_DATA.vadapav.push({
  place_id: "vp11",
  name: "Your Restaurant",
  rating: 4.7,
  user_ratings_total: 3500,
  vicinity: "Your Area, Mumbai",
  category: "vadapav",
  emoji: "🥖",
  lat: 19.0760,
  lng: 72.8777,
  phone: "+91 98765 00000",
  hours: ["Mon-Sun: 8am – 9pm"],
  trending: true
});
```

### Change colours
Edit `style.css` `:root` variables or `tailwind.config` in the HTML `<script>` blocks.

---

## 📋 Features Checklist

- [x] 5 pages (Home, Listing, Detail, Map, Admin)
- [x] Google Places API integration (with demo fallback)
- [x] Dark / Light mode toggle (persisted)
- [x] Mobile responsive design
- [x] Sticky navbar
- [x] Hero search bar
- [x] Category cards
- [x] Restaurant cards with ratings
- [x] Filtering (category, area, rating)
- [x] Sorting (top rated, popular, A–Z)
- [x] Grid / List view toggle
- [x] Pagination
- [x] Restaurant detail page
- [x] Google Maps embed on detail page
- [x] Call button / Directions button
- [x] Map view with markers (requires API key)
- [x] Admin panel with localStorage persistence
- [x] Trending section
- [x] Animated stats counter
- [x] Lazy loading images
- [x] Smooth animations
- [x] SEO meta tags
- [x] Share API support
- [x] Toast notifications

---

Made with ❤️ for Mumbai | MumbaiEats.in
