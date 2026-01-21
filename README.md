# CleverTec Engineering Website

Premium Next.js website for CleverTec Engineering - Engineering Intelligence Into Motion.

## 🚀 Quick Start

### Prerequisites

- Node.js 20.x or later
- npm (comes with Node.js)

### Installation

1. **Extract the project files** to your desired location

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to:
   ```
   http://localhost:3000
   ```

You should see the CleverTec Engineering website running!

## 📁 Project Structure

```
clevertec-engineering/
├── app/                        # Next.js 14 App Router
│   ├── layout.tsx             # Root layout with navigation
│   ├── page.tsx               # Homepage
│   ├── services/              # Services pages
│   │   ├── page.tsx           # Services overview
│   │   ├── automotive-engineering/
│   │   ├── ai-machine-learning/
│   │   ├── software-development/
│   │   └── technical-consulting/
│   ├── about/                 # About page
│   ├── blog/                  # Blog page
│   ├── careers/               # Careers page
│   └── contact/               # Contact page
├── components/                # React components
│   ├── Navigation.tsx         # Header navigation
│   ├── Footer.tsx             # Footer
│   ├── Hero.tsx               # Homepage hero section
│   ├── Services.tsx           # Services section
│   ├── Credentials.tsx        # Credentials section
│   ├── TechStack.tsx          # Technology stack
│   └── CTA.tsx                # Call-to-action section
├── lib/                       # Utility functions
├── public/                    # Static assets
├── styles/                    # Global styles
└── package.json               # Dependencies
```

## 🎨 Customization Guide

### 1. Change Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  background: "#030712",    // Main background
  surface: "#0F172A",       // Card backgrounds
  primary: "#06B6D4",       // Primary accent (cyan)
  accent: "#8B5CF6",        // Secondary accent (purple)
  success: "#10B981",       // Success green
  muted: "#64748B",         // Muted text
},
```

### 2. Update Content

All text content is in the component files. For example:

- **Hero tagline**: Edit `components/Hero.tsx` line 108
- **Services**: Edit `components/Services.tsx` lines 9-52
- **About page**: Edit `app/about/page.tsx`

### 3. Add Images

1. Place images in `public/images/`
2. Reference them in components:
   ```tsx
   <img src="/images/your-image.jpg" alt="Description" />
   ```

### 4. Update Contact Email

Edit `app/contact/page.tsx` and replace `am.guidara@gmail.com` with your email.

### 5. Setup Contact Form

The contact form uses Web3Forms (free service):

1. Go to https://web3forms.com
2. Sign up and get your access key
3. Edit `app/contact/page.tsx` line 40:
   ```typescript
   access_key: "YOUR_ACTUAL_KEY_HERE"
   ```

## 🌐 Deployment

### Deploy to Vercel (Recommended - Free)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to https://vercel.com
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"
   - Done! Your site is live in 2 minutes

### Custom Domain

1. In Vercel dashboard, go to your project
2. Click "Settings" → "Domains"
3. Add your domain (e.g., clevertec.tn)
4. Follow DNS configuration instructions
5. Wait 24-48 hours for DNS propagation

## 🛠️ Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

## 📦 Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons

## 🎯 Features

✅ Fully responsive design  
✅ Smooth animations  
✅ SEO optimized  
✅ Fast loading  
✅ Premium design  
✅ Glass morphism effects  
✅ Particle animation hero  
✅ Contact form  
✅ Blog structure ready  
✅ Multi-language ready  

## 📝 Next Steps

1. ✅ Run the site locally
2. ✅ Customize colors and content
3. ✅ Add your images
4. ✅ Setup contact form
5. ✅ Deploy to Vercel
6. ✅ Add custom domain
7. ✅ Add Google Analytics (optional)
8. ✅ Start adding blog posts

## 🆘 Need Help?

- **Documentation**: Check CUSTOMIZATION-GUIDE.md
- **Deployment**: Check DEPLOYMENT.md
- **Issues**: Create an issue on GitHub

## 📄 License

© 2025 CleverTec Engineering. All rights reserved.
