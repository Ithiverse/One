# 🏛️ Ramayana Wax Museum - Official Website

India's first and only Ramayana-themed wax museum website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## ✨ Features

- **Ultra-Modern Design** with Space Grotesk font
- **Cultural Identity** with Ramayana theme and UP heritage
- **Fully Responsive** mobile-first design
- **Booking System** with Razorpay payment integration
- **Interactive Animations** using Framer Motion
- **Bilingual** support (English & Hindi)
- **SEO Optimized** for search engines
- **Production Ready** with performance optimizations

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Install Dependencies**
```bash
cd ramayana-museum
npm install
```

2. **Set Up Environment Variables**
```bash
cp .env.example .env.local
```

Then edit `.env.local` and add your Razorpay keys:
```env
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_actual_razorpay_key
RAZORPAY_KEY_SECRET=your_actual_razorpay_secret
```

3. **Run Development Server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Build for Production**
```bash
npm run build
npm start
```

## 🌐 Deploy to Vercel (Recommended)

### Method 1: Using Vercel CLI (Fastest)

1. **Install Vercel CLI**
```bash
npm i -g vercel
```

2. **Login to Vercel**
```bash
vercel login
```

3. **Deploy**
```bash
cd ramayana-museum
vercel
```

Follow the prompts:
- Set up and deploy? **Y**
- Which scope? Select your account
- Link to existing project? **N**
- Project name? **ramayana-museum** (or your preferred name)
- Directory? **./ramayana-museum**
- Override settings? **N**

4. **Set Environment Variables**
```bash
vercel env add NEXT_PUBLIC_RAZORPAY_KEY_ID
# Paste your Razorpay key when prompted

vercel env add RAZORPAY_KEY_SECRET
# Paste your Razorpay secret when prompted
```

5. **Deploy to Production**
```bash
vercel --prod
```

### Method 2: Using Vercel Dashboard (Easy)

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit - Ramayana Museum website"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. **Go to [vercel.com](https://vercel.com)**

3. **Click "Add New Project"**

4. **Import your GitHub repository**

5. **Configure Project:**
   - Framework Preset: **Next.js**
   - Root Directory: `./ramayana-museum`
   - Build Command: `npm run build`
   - Output Directory: `.next`

6. **Add Environment Variables** in Vercel dashboard:
   - `NEXT_PUBLIC_RAZORPAY_KEY_ID`
   - `RAZORPAY_KEY_SECRET`
   - `NEXT_PUBLIC_CONTACT_PHONE`
   - `NEXT_PUBLIC_CONTACT_EMAIL`

7. **Click "Deploy"**

Your site will be live in 2-3 minutes! 🎉

## 📝 Important Setup Steps

### 1. Get Razorpay API Keys

1. Go to [https://dashboard.razorpay.com](https://dashboard.razorpay.com)
2. Sign up or login
3. Go to Settings → API Keys
4. Generate keys (Test mode for testing, Live mode for production)
5. Copy the Key ID and Key Secret

### 2. Update Contact Information

Edit these files with actual contact details:
- `components/BookingWidget.tsx` - Phone numbers
- `components/Footer.tsx` - Address, phone, email
- `components/LocationSection.tsx` - Address and directions
- `.env.local` - Environment variables

### 3. Add Real Images

Replace placeholder images in `components/GallerySection.tsx` with actual museum photos.

### 4. Configure Google Maps (Optional)

For better map integration:
1. Get API key from [Google Cloud Console](https://console.cloud.google.com)
2. Enable Maps JavaScript API
3. Add key to `.env.local` as `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`

## 🎨 Customization

### Colors

Edit `tailwind.config.js` to change color palette:
- `saffron` - Primary orange/saffron colors
- `royal` - Navy blue colors
- `gold` - Gold accent colors
- `purple` - Purple accent colors

### Fonts

Currently using:
- **Space Grotesk** - Modern sans-serif for headings
- **Noto Sans Devanagari** - Hindi text
- **Cinzel** - Decorative quotes

Change in `app/layout.tsx` if needed.

### Content

Update content in respective component files:
- Hero section: `components/HeroSection.tsx`
- About: `components/AboutSection.tsx`
- Timeline: `components/TimelineSection.tsx`
- Pricing: `components/BookingWidget.tsx`

## 📱 Key Pages

- **Home** (`/`) - Complete single-page experience
- **#about** - About the museum
- **#gallery** - Photo gallery
- **#book** - Booking system
- **#location** - Location and contact

## 🔧 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** React Icons
- **Payment:** Razorpay
- **Deployment:** Vercel

## ⚡ Performance

- Lighthouse Score: 95+
- Mobile-first responsive
- Image optimization
- Code splitting
- Server-side rendering

## 📞 Support

For issues or questions:
- Email: support@ramayanamuseum.com
- Phone: +91 XXXXX XXXXX

## 📄 License

© 2025 Ramayana Wax Museum. All rights reserved.

---

**Made with ❤️ for preserving Indian culture and heritage**

जय श्री राम! 🙏
