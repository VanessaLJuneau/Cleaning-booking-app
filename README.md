# 🧹 Maria's Cleaning Service - Booking MVP

A simple, fast, and mobile-first booking system for independent house cleaners to get customers online.

## Features

- ✅ **Customer Booking Form** - Clean, responsive booking interface
- ✅ **Admin Dashboard** - View all bookings at a glance  
- ✅ **Double-Booking Prevention** - Prevents same time slots from being booked twice
- ✅ **Mobile-First Design** - Optimized for phones and tablets
- ✅ **Form Validation** - Frontend and backend validation
- ✅ **Zero Authentication** - Works out of the box (auth can be added later)
- ✅ **Built for Multi-Tenant Growth** - Ready to become SaaS

## Tech Stack

- **Frontend**: HTML + Tailwind CSS + Vanilla JavaScript (no build step)
- **Backend**: Node.js + Express
- **Database**: JSON file (swappable for real DB later)
- **Hosting**: Render (free tier)

## Project Structure

```
.
├── server/
│   ├── index.js              # Express server entry point
│   ├── storage.js            # JSON file storage utilities
│   ├── validation.js         # Booking validation logic
│   └── routes/
│       └── bookings.js       # API endpoints
├── public/
│   ├── index.html            # Customer booking page
│   ├── app.js                # Booking form logic
│   ├── admin.html            # Admin dashboard
│   └── admin.js              # Admin dashboard logic
├── data/
│   └── bookings.json         # Booking data (auto-created)
├── package.json
├── .env.example
└── README.md
```

## Quick Start (Local Setup)

### Prerequisites
- Node.js 14+ ([Download here](https://nodejs.org/))
- A text editor (VS Code recommended)

### Installation

1. **Extract/Clone the project**
   ```bash
   cd marias-cleaning-service
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file** (optional - defaults work fine)
   ```bash
   cp .env.example .env
   ```

4. **Start the server**
   ```bash
   npm start
   ```
   
   You'll see:
   ```
   🧹 Maria's Cleaning Service is running on http://localhost:3000
   📱 Booking page: http://localhost:3000
   📊 Admin page: http://localhost:3000/admin.html
   ```

5. **Open in browser**
   - **Customer Booking**: http://localhost:3000
   - **Admin Dashboard**: http://localhost:3000/admin.html

### Test Locally

1. Fill out the booking form and submit
2. You'll see a success confirmation
3. Go to the admin page and see your booking in the table
4. Try booking the same time slot again → you'll get an error
5. Try submitting with an empty field → validation error

---

## Deploy to Cloud (Free)

### Option A: Render.com (Recommended)

Render offers a free tier perfect for this MVP.

#### Steps:

1. **Push to GitHub**
   - Create a GitHub account (if you don't have one)
   - Create a new public repository
   - Push your project code to GitHub

2. **Sign up for Render**
   - Go to [render.com](https://render.com)
   - Sign up with GitHub

3. **Create a new Web Service**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Fill in:
     - **Name**: `marias-cleaning-service`
     - **OS**: Ubuntu
     - **Runtime**: Node
     - **Build command**: `npm install`
     - **Start command**: `node server/index.js`
   - Keep other settings as default
   - Click "Create Web Service"

4. **Wait for deploy** (~2 minutes)
   - Render will show your app's URL like `https://marias-cleaning-service.onrender.com`
   - Share this link with clients!

**Why Render?**
- Free tier is genuinely free
- No credit card required
- Spins down after 15 min inactivity (OK for now)
- Can upgrade to paid later
- JSON file storage works fine
- Can migrate to PostgreSQL for free when scaling

---

### Option B: Railway.app

Quick and modern alternative:

1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repo
5. Railway auto-detects Node.js and deploys
6. Open provided URL

---

### Option C: Vercel (If You Want to Use Serverless)

⚠️ **Note**: Vercel works, but requires moving to serverless functions. For simplicity, stick with **Render**.

---

## Demo to Clients (Before Deploying)

If you want to share a link with clients **before** deploying to the cloud, use **ngrok** for a temporary tunnel:

### Using ngrok

1. Download [ngrok](https://ngrok.com)

2. In your project folder, start the server:
   ```bash
   npm start
   ```

3. In another terminal/PowerShell, run:
   ```bash
   ngrok http 3000
   ```

4. ngrok gives you a URL like: `https://abc123def456.ngrok.io`

5. Share that link with clients
   - ⚠️ URL changes after ~2 hours (free tier)
   - Perfect for quick demos

---

## Configuration

Edit `.env` to customize:

```env
PORT=3000                                          # Server port
BUSINESS_ID=1                                      # For multi-tenant (v2)
BUSINESS_NAME=Maria's Cleaning Service            # Business name
BUSINESS_DESCRIPTION=Professional house cleaning  # Short description
```

Services and time slots are hardcoded in `/public/app.js` (easy to move to database later).

---

## API Endpoints

### GET `/api/bookings`
Fetch all bookings (used by admin page)

**Response:**
```json
[
  {
    "id": "1234567890",
    "businessId": "1",
    "name": "John Smith",
    "phone": "(555) 123-4567",
    "address": "123 Main St",
    "service": "Standard Clean",
    "date": "2024-03-25",
    "time": "09:00",
    "createdAt": "2024-03-18T15:30:00.000Z"
  }
]
```

### POST `/api/bookings`
Create a new booking

**Request:**
```json
{
  "name": "John Smith",
  "phone": "(555) 123-4567",
  "address": "123 Main St",
  "service": "Standard Clean",
  "date": "2024-03-25",
  "time": "09:00"
}
```

**Response (Success):**
```json
{
  "success": true,
  "booking": { ... },
  "message": "Booking confirmed! We will contact you soon."
}
```

**Response (Error - Double Booking):**
```json
{
  "success": false,
  "error": "This date and time slot are already booked. Please select a different time."
}
```

---

## Roadmap to SaaS

The code is already designed for multi-tenant scaling:

- ✅ Each booking includes `businessId`
- ✅ Storage utilities support filtering by `businessId`
- ✅ API routes use `businessId` from env or request

**To scale to SaaS (v2), add:**
1. User authentication (login for cleaners)
2. Business creation form (each cleaner creates their own business)
3. Database migration (PostgreSQL on Render)
4. Stripe payments for subscription
5. Dashboard to manage services, pricing, availability

---

## Troubleshooting

### Port 3000 already in use
```bash
# Kill the process on port 3000 (Windows):
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### npm install errors
- Delete `node_modules` folder and `package-lock.json`
- Run `npm install` again

### "Cannot find module 'express'"
```bash
# Make sure dependencies are installed:
npm install
```

### Bookings not saving
- Check `/data/bookings.json` exists
- Check file permissions
- Server logs will show any errors

### 404 on `/admin.html`
- Make sure you're at `http://localhost:3000/admin.html`
- The `admin.html` file must be in the `/public` folder

---

## File Size & Performance

- **Frontend**: ~50KB (HTML + CSS via CDN + JS)
- **No build step**: Code ships as-is
- **Load time**: <2 seconds on 4G
- **Mobile optimized**: Responsive design, big buttons

---

## Security Notes

⚠️ **This is an MVP, not production-ready. For real use:**

1. Add admin authentication (password or OAuth)
2. Add rate limiting to API
3. Add email notifications to both cleaner & customer
4. Add phone number validation (API call)
5. Add HTTPS (automatic with Render/Vercel)
6. Sanitize inputs (basic validation is done)

---

## Need Help?

- Check server logs when running locally
- Look in `/data/bookings.json` to see raw data
- Open browser DevTools (F12) to see API calls
- Check render.com logs if deployed

---

## License

MIT

---

**Ready to get customers? Deploy to Render and share the link!** 🚀
