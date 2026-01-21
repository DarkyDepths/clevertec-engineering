# Deployment Guide - CleverTec Engineering Website

This guide will walk you through deploying your website to the internet using Vercel (free and easiest option).

## 🚀 Option 1: Vercel (Recommended - FREE)

Vercel is the company behind Next.js, so it's perfectly optimized for your site.

### Step 1: Create Accounts

**A. GitHub Account**
1. Go to https://github.com
2. Click "Sign up"
3. Follow the registration process
4. Verify your email

**B. Vercel Account**
1. Go to https://vercel.com
2. Click "Sign Up"
3. Choose "Continue with GitHub" (easiest option)
4. Authorize Vercel to access your GitHub

### Step 2: Push Code to GitHub

**On your computer:**

```bash
# Navigate to your project folder
cd path/to/clevertec-engineering

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit: CleverTec Engineering website"

# Create a new repository on GitHub:
# 1. Go to https://github.com/new
# 2. Name it: clevertec-engineering
# 3. Don't initialize with README (we already have one)
# 4. Click "Create repository"

# Connect your local repo to GitHub (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/clevertec-engineering.git

# Push your code
git push -u origin main
```

**Alternatively - Use GitHub Desktop (Easier):**

1. Download GitHub Desktop: https://desktop.github.com
2. Install and sign in
3. Click "Add" → "Add Existing Repository"
4. Select your clevertec-engineering folder
5. Click "Publish repository"
6. Done!

### Step 3: Deploy on Vercel

**Super Simple Method:**

1. Go to https://vercel.com/new
2. You'll see your GitHub repositories
3. Find "clevertec-engineering" and click "Import"
4. Vercel automatically detects it's a Next.js project
5. Click "Deploy"
6. Wait 2-3 minutes
7. **DONE!** Your site is live at: `https://clevertec-engineering.vercel.app`

### Step 4: Custom Domain (Optional)

**A. Buy a Domain**

Recommended registrars:
- Namecheap: https://namecheap.com (~$10-15/year)
- Google Domains: https://domains.google
- GoDaddy: https://godaddy.com

**For Tunisia (.tn domain):**
- ATI (Tunisia): https://www.ati.tn

**B. Connect Domain to Vercel**

1. In Vercel dashboard, go to your project
2. Click "Settings" → "Domains"
3. Enter your domain (e.g., `clevertec.tn`)
4. Vercel will show DNS configuration

**C. Update DNS Settings**

Go to your domain registrar and add these records:

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

**D. Wait for Propagation**
- DNS changes take 24-48 hours
- Check status at: https://dnschecker.org

### Step 5: Enable HTTPS (Automatic)

Vercel automatically provides free SSL certificates. Within 24 hours of domain setup, your site will have HTTPS.

## 📊 Post-Deployment Checklist

✅ **Test all pages:**
- Homepage
- Services pages (all 4)
- About
- Blog
- Careers
- Contact

✅ **Test contact form:**
- Make sure Web3Forms key is added
- Send a test message
- Verify you receive it

✅ **Check mobile:**
- Open site on phone
- Test navigation
- Verify all images load

✅ **SEO Setup:**
- Add Google Analytics (optional)
- Submit to Google Search Console
- Create sitemap (Vercel does this automatically)

## 🔄 Updating Your Site

Every time you want to make changes:

```bash
# 1. Make your changes in the code

# 2. Commit changes
git add .
git commit -m "Updated services page"

# 3. Push to GitHub
git push

# 4. Vercel automatically deploys the new version in 2 minutes!
```

**No need to manually redeploy!** Vercel watches your GitHub repo and auto-deploys on every push.

## 🌐 Option 2: Alternative Hosting

### Netlify (Also Free)

1. Go to https://netlify.com
2. Sign up with GitHub
3. Click "New site from Git"
4. Select your repository
5. Build command: `npm run build`
6. Publish directory: `.next`
7. Click "Deploy"

### AWS Amplify (More Complex)

1. Go to AWS Console
2. Search for "Amplify"
3. Connect GitHub repository
4. Follow deployment wizard
5. More expensive than Vercel/Netlify

### Traditional Server (VPS)

**If you want full control:**

1. Buy a VPS (DigitalOcean, Linode, Vultr)
2. Install Node.js
3. Clone your repository
4. Run `npm install && npm run build`
5. Use PM2 to keep app running
6. Setup Nginx as reverse proxy
7. Configure SSL with Let's Encrypt

**⚠️ Only do this if you're experienced with servers!**

## 📧 Custom Email Setup

### Option 1: Google Workspace (Professional)

1. Go to https://workspace.google.com
2. Sign up (~$6/user/month)
3. Verify domain ownership
4. Create email: contact@clevertec.tn

### Option 2: Zoho Mail (Free Tier)

1. Go to https://zoho.com/mail
2. Sign up for free plan (1 user)
3. Add your domain
4. Verify ownership
5. Create email: contact@clevertec.tn

### Option 3: ProtonMail (Privacy-Focused)

1. Go to https://proton.me
2. Sign up for custom domain plan
3. Follow setup wizard

## 🔒 Security Best Practices

✅ **Environment Variables**

For sensitive data (API keys, etc.):

1. In Vercel dashboard → Settings → Environment Variables
2. Add:
   - `WEB3FORMS_KEY`
   - `GOOGLE_ANALYTICS_ID`
   - etc.

3. Access in code:
   ```typescript
   const apiKey = process.env.WEB3FORMS_KEY;
   ```

✅ **HTTPS Only**

Vercel enforces HTTPS automatically. If using another host, ensure SSL is enabled.

✅ **Contact Form Protection**

Add rate limiting or CAPTCHA to prevent spam:
- Google reCAPTCHA
- Cloudflare Turnstile
- hCaptcha

## 📈 Performance Monitoring

### Vercel Analytics (Built-in)

1. Go to project in Vercel
2. Click "Analytics" tab
3. View:
   - Page views
   - Load times
   - Visitor locations
   - Device types

### Google PageSpeed Insights

1. Go to https://pagespeed.web.dev
2. Enter your URL
3. Get performance score
4. Follow recommendations

**Your site should score 90+ easily!**

## 🐛 Troubleshooting Deployment Issues

**Issue:** Build fails on Vercel

**Solution:**
```bash
# Test build locally first
npm run build

# If it fails locally, fix errors
# If it works locally but fails on Vercel:
# - Check Node.js version
# - Check environment variables
# - Check Vercel logs
```

**Issue:** Images not loading

**Solution:**
- Ensure images are in `public/` folder
- Use correct path: `/images/photo.jpg` not `./images/photo.jpg`
- Check file names (case-sensitive)

**Issue:** Contact form not working

**Solution:**
- Verify Web3Forms API key is correct
- Check browser console for errors
- Test form locally first

**Issue:** Custom domain not working

**Solution:**
- Wait 24-48 hours for DNS propagation
- Check DNS records at registrar
- Verify records match Vercel's requirements
- Use https://dnschecker.org to check propagation

## 💰 Cost Breakdown

### Free Tier (Perfect for Starting)

| Service | Cost | Includes |
|---------|------|----------|
| Vercel Hosting | **FREE** | Unlimited bandwidth, 100 GB-hrs compute |
| Vercel SSL | **FREE** | Automatic HTTPS certificate |
| GitHub | **FREE** | Unlimited repositories |
| Web3Forms | **FREE** | 250 submissions/month |

### Paid Services (Optional)

| Service | Cost | Purpose |
|---------|------|---------|
| Domain (.com) | $12/year | clevertec.com |
| Domain (.tn) | ~$30/year | clevertec.tn |
| Google Workspace | $6/user/month | professional email |
| Vercel Pro | $20/month | Analytics, password protection |

**Total to start: $0-12/year** (just domain)

## ✅ Launch Checklist

Before announcing your site:

- [ ] Test all pages on desktop
- [ ] Test all pages on mobile
- [ ] Test contact form (send yourself a message)
- [ ] Check all links work
- [ ] Verify images load properly
- [ ] Test on different browsers (Chrome, Firefox, Safari)
- [ ] Check site speed (should be <3 seconds)
- [ ] Setup Google Analytics
- [ ] Setup Google Search Console
- [ ] Create social media profiles
- [ ] Add site to LinkedIn company page
- [ ] Share with friends for feedback

## 🎉 You're Live!

Congratulations! Your CleverTec Engineering website is now live on the internet.

**Next steps:**
1. Share the URL with your network
2. Add to LinkedIn profile
3. Update email signatures
4. Add to business cards
5. Submit to Google for indexing
6. Start creating blog content
7. Monitor analytics

**Questions?** Check the README.md or CUSTOMIZATION-GUIDE.md

---

**Your site is deployed at:**
- Vercel URL: `https://clevertec-engineering.vercel.app`
- Custom domain (when setup): `https://clevertec.tn`
