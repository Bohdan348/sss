# Seals Valves & Piping Equipment, LLC - Website

A minimal, production-ready marketing website with RFQ functionality for **Seals Valves & Piping Equipment, LLC**.

Inspired by Valve City Inc's clean design, this site focuses on clearly communicating the three core business scopes: **Seals**, **Valves**, and **Piping Equipment**.

## 🚀 Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** (custom blue/red color scheme)
- **Prisma** (SQLite database)
- **React Hook Form** + **Zod** (form validation)

## 📁 Project Structure

```
seals-valves-piping/
├── app/
│   ├── api/rfq/route.ts         # RFQ submission API
│   ├── contact/page.tsx          # Contact page
│   ├── privacy/page.tsx          # Privacy policy
│   ├── rfq/page.tsx              # 2-step RFQ form
│   ├── terms/page.tsx            # Terms of service
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout with Header/Footer
│   ├── page.tsx                  # Home page
│   ├── robots.ts                 # SEO robots.txt
│   └── sitemap.ts                # SEO sitemap
├── components/
│   ├── ui/Button.tsx             # Reusable button component
│   ├── Footer.tsx                # Site footer
│   └── Header.tsx                # Site header with navigation
├── lib/
│   ├── validations/rfq.ts        # Zod schema for RFQ
│   └── prisma.ts                 # Prisma client singleton
├── prisma/
│   └── schema.prisma             # Database schema
├── .env.example                  # Environment variables template
├── next.config.js
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## 🛠️ Setup Instructions

### 1. Install Dependencies

```bash
cd /Users/bohdan/.gemini/antigravity/scratch/seals-valves-piping
npm install
```

### 2. Set Up Environment Variables

Copy the example environment file:

```bash
cp .env.example .env
```

The `.env` file contains:
```
DATABASE_URL="file:./dev.db"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

**Note:** For production (Vercel), update `NEXT_PUBLIC_SITE_URL` to your actual domain.

### 3. Initialize Database

Generate Prisma client and create the database:

```bash
npx prisma generate
npx prisma migrate dev --name init
```

This creates a SQLite database (`dev.db`) with the RFQ table.

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 Updating Placeholders

The site uses placeholders for contact information that you should update:

### Option 1: Search and Replace (Quick)

Open your code editor and search for these placeholders across all files:

- `[PHONE]` → Your actual phone number (e.g., `713-555-0100`)
- `[EMAIL]` → Your actual email (e.g., `info@sealsvalvespiping.com`)
- `[CITY]` → Your city (e.g., `Houston`)
- `[ADDRESS]` → Your street address
- `[ZIP]` → Your zip code
- `[HOURS]` → Your business hours (e.g., `Mon-Fri: 8am-5pm CST`)
- `(confirm)` → Remove this tag after confirming certifications

### Option 2: Files to Update Manually

1. **Header** (`components/Header.tsx`) - Line 33: Phone number
2. **Footer** (`components/Footer.tsx`) - Lines 14-17: City, phone, email
3. **Contact Page** (`app/contact/page.tsx`) - Lines 25-40: All contact info
4. **Privacy Page** (`app/privacy/page.tsx`) - Line 68: Contact info
5. **Terms Page** (`app/terms/page.tsx`) - Line 88: Contact info
6. **Home Page** (`app/page.tsx`) - Line 130: Documentation disclaimer

## 🗄️ Database Management

### View Database with Prisma Studio

```bash
npx prisma studio
```

This opens a GUI at `http://localhost:5555` where you can:
- View all RFQ submissions
- Update RFQ status (new → in-progress → quoted → closed)
- Delete spam submissions
- Export data

### Database Schema

The `RFQ` table stores:
- Category (Seals, Valves, or Piping Equipment)
- Product specs (description, material, size, pressure rating, quantity, timeline)
- Contact info (name, company, email, phone, location, notes)
- Status tracking (new, in-progress, quoted, closed)
- Timestamps (createdAt, updatedAt)

## 🚢 Deployment to Vercel

### 1. Push to GitHub

```bash
cd /Users/bohdan/.gemini/antigravity/scratch/seals-valves-piping
git init
git add .
git commit -m "Initial commit - Seals Valves & Piping Equipment website"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### 2. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"Add New Project"**
3. Import your GitHub repository
4. Vercel will auto-detect Next.js and configure build settings
5. Add environment variables in Vercel dashboard:
   - `DATABASE_URL` → `file:./prod.db` (or use Vercel Postgres for production)
   - `NEXT_PUBLIC_SITE_URL` → `https://your-domain.com`
6. Click **"Deploy"**

### 3. Production Database Options

**Option A: SQLite (Simple)**
- Works on Vercel but database resets on each deployment
- Good for testing, NOT recommended for production

**Option B: Vercel Postgres (Recommended)**
1. In Vercel dashboard, go to your project
2. Click **Storage** → **Create Database** → **Postgres**
3. Copy the `DATABASE_URL` connection string
4. Update `prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "postgresql"  // Change from "sqlite"
     url      = env("DATABASE_URL")
   }
   ```
5. Run `npx prisma generate` and redeploy

**Option C: External Database**
- Use PlanetScale, Supabase, or Railway
- Update `DATABASE_URL` in Vercel environment variables

## 🎨 Customization

### Colors

Edit `tailwind.config.ts` to change the color scheme:

```typescript
colors: {
  blue: {
    900: '#0B1F3A',  // Dark blue (headers, text)
    700: '#114A9F',  // Medium blue (buttons, links)
    100: '#EAF2FF',  // Light blue (backgrounds)
  },
  red: {
    600: '#D32F2F',  // Red (accent, CTAs)
    400: '#EF5350',  // Light red (hover states)
  },
}
```

### Typography

The site uses **Inter** font from Google Fonts. To change:

Edit `app/layout.tsx`:

```typescript
import { Roboto } from "next/font/google";

const roboto = Roboto({ 
  subsets: ["latin"],
  weight: ['400', '700', '900'] 
});
```

### Content

- **Home page**: Edit `app/page.tsx`
- **RFQ form**: Edit `app/rfq/page.tsx`
- **Contact info**: See "Updating Placeholders" section above

## 📦 Build for Production

To test the production build locally:

```bash
npm run build
npm start
```

This runs the optimized production build at `http://localhost:3000`.

## 🔍 SEO Features

- ✅ **Per-page metadata** (title, description, OG tags)
- ✅ **Dynamic sitemap** (`/sitemap.xml`)
- ✅ **Robots.txt** (`/robots.txt`)
- ✅ **Semantic HTML** (proper heading structure)
- ✅ **Mobile-responsive** (tested on all screen sizes)
- ✅ **Fast load times** (Next.js optimizations)

## 🛡️ Spam Protection

The RFQ form includes:
- **Honeypot field** (hidden field that bots fill out)
- **Zod validation** (server-side validation)
- **Rate limiting** (can be added via middleware if needed)

## 📞 Support

For questions or issues:
- Email: [EMAIL]
- Phone: [PHONE]

---

## 🎯 Site Features Summary

### Pages (4 total)
1. **Home** - Hero, 3 business pillars, how we work, documentation, CTA
2. **Request Quote** - 2-step RFQ form with validation
3. **Contact** - Contact information and quick request section
4. **Privacy & Terms** - Legal pages

### Design Principles
- ✅ Minimal sections (no clutter)
- ✅ Clean typography (Inter font)
- ✅ Flat backgrounds (no heavy gradients)
- ✅ Generous whitespace
- ✅ Single CTA style (blue primary, red accent)
- ✅ No complex animations
- ✅ Fully responsive

### Business Scope (Clear within 5 seconds on Home)
1. **Seals** (gaskets, O-rings, packing, kits)
2. **Valves** (ball, gate, globe, check, butterfly, specialty)
3. **Piping Equipment** (flanges, fittings, studs/bolting, gasket kits)

---

**Built with ❤️ for industrial excellence**
