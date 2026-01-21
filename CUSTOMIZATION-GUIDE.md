# CleverTec Engineering - Customization Guide

This guide will help you customize every aspect of the website.

## 🎨 Visual Customization

### Colors

**File:** `tailwind.config.ts`

```typescript
colors: {
  background: "#030712",    // Deep space black
  surface: "#0F172A",       // Charcoal for cards
  primary: "#06B6D4",       // Cyan blue (main brand)
  accent: "#8B5CF6",        // Purple (secondary)
  success: "#10B981",       // Green for success states
  muted: "#64748B",         // Gray for muted text
}
```

**To change:**
1. Open `tailwind.config.ts`
2. Modify the hex color codes
3. Save and the site updates automatically

### Fonts

**Current fonts:**
- Headings: Space Grotesk (futuristic)
- Body: Inter (clean, readable)
- Code: JetBrains Mono

**To change:**
1. Open `app/layout.tsx`
2. Import different Google Fonts:
   ```typescript
   import { YourFont } from "next/font/google";
   ```
3. Update the font variables

### Logo

**Current:** Text-based "CLEVERTEC ENGINEERING"

**To add image logo:**
1. Place logo in `public/images/logo.png`
2. Edit `components/Navigation.tsx` line 40:
   ```tsx
   <img src="/images/logo.png" alt="CleverTec" className="h-10" />
   ```

## 📝 Content Customization

### Homepage Hero

**File:** `components/Hero.tsx`

**Tagline** (line 108):
```tsx
Engineering Intelligence Into Motion
```

**Subheadline** (line 117):
```tsx
Elite automotive engineering, AI solutions...
```

**CTA Buttons** (lines 130-152):
```tsx
<Link href="/contact">Start Your Project</Link>
<Link href="/services">Explore Services</Link>
```

### Services Section

**File:** `components/Services.tsx`

**Add/remove/edit services** (lines 9-52):
```typescript
const services = [
  {
    icon: Car,
    title: "Your Service Name",
    description: "Your description",
    features: ["Feature 1", "Feature 2"],
    href: "/services/your-service",
    color: "from-blue-500 to-cyan-500",
  },
  // Add more services...
];
```

### Company Credentials

**File:** `components/Credentials.tsx`

**Stats** (lines 8-13):
```typescript
{ icon: Award, value: "5+", label: "Years at Tier-1" }
```

**Credentials list** (lines 15-22):
```typescript
"PhD in Wireless Sensor Networks & IoT",
"Led Mercedes-Benz Connectivity Testing",
// Add your credentials...
```

**Company logos** (lines 79-95):
```tsx
<div>BOSCH</div>
<div>MERCEDES-BENZ</div>
// Add your partner companies
```

### Technology Stack

**File:** `components/TechStack.tsx`

**Edit technologies** (lines 7-14):
```typescript
const technologies = {
  "Languages": ["Python", "C/C++", ...],
  "AI/ML": ["TensorFlow", "Keras", ...],
  // Add your tech categories
};
```

### About Page

**File:** `app/about/page.tsx`

**Founder info** (lines 88-125):
- Name, title, description
- Professional photo placeholder
- LinkedIn link

**Timeline** (lines 8-46):
```typescript
{
  year: "2025",
  title: "Your Position",
  company: "Your Company",
  description: "What you did",
  achievements: ["Achievement 1", "Achievement 2"],
}
```

### Footer

**File:** `components/Footer.tsx`

**Links** (lines 8-23):
```typescript
const footerLinks = {
  services: [
    { label: "Service Name", href: "/services/slug" }
  ],
  company: [
    { label: "Page Name", href: "/page" }
  ],
};
```

**Contact info** (lines 76-95):
- Update LinkedIn URL
- Update email
- Update office locations

## 🖼️ Images

### Adding Images

1. **Place images in:** `public/images/`
   ```
   public/
   └── images/
       ├── hero-bg.jpg
       ├── team-photo.jpg
       └── office.jpg
   ```

2. **Use in components:**
   ```tsx
   <img src="/images/hero-bg.jpg" alt="Description" />
   ```

### Founder Photo

**Replace placeholder in** `app/about/page.tsx` (lines 62-73):

```tsx
<img 
  src="/images/founder.jpg" 
  alt="Dr. Amir Guidara" 
  className="w-full h-full object-cover rounded-2xl"
/>
```

### Company Logos (Bosch, Mercedes, etc.)

1. Download official logos
2. Place in `public/logos/`
3. Update `components/Hero.tsx` (lines 170-175):

```tsx
<img src="/logos/bosch.svg" alt="Bosch" className="h-8" />
<img src="/logos/mercedes.svg" alt="Mercedes" className="h-8" />
```

## 📧 Contact Form Setup

**File:** `app/contact/page.tsx`

### Using Web3Forms (Free & Easy)

1. Go to https://web3forms.com
2. Sign up (free)
3. Get your access key
4. Edit line 40:
   ```typescript
   access_key: "paste-your-key-here"
   ```

### Alternative: EmailJS

1. Sign up at https://emailjs.com
2. Install: `npm install @emailjs/browser`
3. Replace form submission logic

## 🌍 Adding Languages

### Current: English
### To Add: French, German, Arabic

**Option 1: next-intl (Recommended)**

1. Install:
   ```bash
   npm install next-intl
   ```

2. Create translation files:
   ```
   locales/
   ├── en.json
   ├── fr.json
   ├── de.json
   └── ar.json
   ```

3. Wrap app in IntlProvider

**Option 2: Simple approach (for now)**

Create separate content files:
```typescript
// content/en.ts
export const content = {
  hero: {
    title: "Engineering Intelligence Into Motion",
    subtitle: "Elite automotive engineering..."
  }
}

// content/fr.ts
export const content = {
  hero: {
    title: "Ingénierie de l'intelligence en mouvement",
    subtitle: "Ingénierie automobile d'élite..."
  }
}
```

## 📱 Responsive Design

Everything is already responsive, but to adjust:

**Breakpoints:**
- `sm:` - 640px
- `md:` - 768px
- `lg:` - 1024px
- `xl:` - 1280px

**Example:**
```tsx
<div className="text-2xl md:text-4xl lg:text-6xl">
  Responsive Heading
</div>
```

## 🎬 Animation Customization

**File:** Any component using `framer-motion`

**Adjust animation speed:**
```tsx
transition={{ duration: 0.6 }} // Change 0.6 to your preference
```

**Adjust animation delay:**
```tsx
transition={{ delay: 0.2 }} // Stagger animations
```

**Disable animations:**
Remove or comment out `motion.` components:
```tsx
// Before
<motion.div initial={{ opacity: 0 }}>

// After
<div>
```

## 📊 Analytics

### Google Analytics

1. Get GA4 tracking ID from https://analytics.google.com
2. Install next-third-parties:
   ```bash
   npm install @next/third-parties
   ```
3. Add to `app/layout.tsx`:
   ```tsx
   import { GoogleAnalytics } from '@next/third-parties/google'
   
   export default function RootLayout() {
     return (
       <html>
         <body>
           {children}
           <GoogleAnalytics gaId="G-XXXXXXXXXX" />
         </body>
       </html>
     )
   }
   ```

## 🔍 SEO Optimization

**File:** `app/layout.tsx`

**Update metadata** (lines 19-27):
```typescript
export const metadata: Metadata = {
  title: "Your Company Name",
  description: "Your description",
  keywords: ["keyword1", "keyword2"],
  // Add more SEO fields
};
```

**Page-specific SEO:**

Add to any page:
```typescript
export const metadata = {
  title: "About Us | CleverTec",
  description: "Learn about CleverTec Engineering"
};
```

## 🎯 Quick Wins

**5-Minute Customizations:**
1. ✅ Change colors in `tailwind.config.ts`
2. ✅ Update hero tagline in `components/Hero.tsx`
3. ✅ Update email in `components/Footer.tsx`
4. ✅ Add your logo image

**1-Hour Customizations:**
1. ✅ Replace all text content
2. ✅ Add real images
3. ✅ Setup contact form
4. ✅ Update about page timeline

**Half-Day Customizations:**
1. ✅ Add new service pages
2. ✅ Create blog posts
3. ✅ Add language switcher
4. ✅ Integrate analytics

## 🆘 Common Issues

**Issue:** Changes not appearing
- **Solution:** Restart dev server: `Ctrl+C` then `npm run dev`

**Issue:** Styling broken
- **Solution:** Check Tailwind class names, ensure valid CSS

**Issue:** Build errors
- **Solution:** Run `npm run build` to see detailed errors

## 📞 Need More Help?

Refer to:
- README.md for setup
- DEPLOYMENT.md for going live
- Official Next.js docs: https://nextjs.org/docs
