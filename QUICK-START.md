# 🚀 QUICK START GUIDE

Get your CleverTec Engineering website running in 10 minutes!

## ⚡ Super Fast Setup

### 1. Install Node.js (5 minutes)

**Windows / Mac:**
1. Go to https://nodejs.org
2. Download the LTS version (left button)
3. Run installer
4. Click "Next" through everything
5. Restart your computer

**Verify installation:**
Open terminal/command prompt and type:
```bash
node --version
```
Should show: `v20.x.x` or similar

### 2. Run the Website (2 minutes)

**Open terminal** in your project folder:

**Windows:**
- Right-click folder → "Open in Terminal"
- Or: Shift + Right-click → "Open PowerShell window here"

**Mac:**
- Right-click folder → "New Terminal at Folder"

**Run these commands:**
```bash
# Install dependencies (only needed once)
npm install

# Start the website
npm run dev
```

**Wait 10-20 seconds, then:**

Open your browser and go to:
```
http://localhost:3000
```

**🎉 You should see your website!**

## 🎨 Make It Yours (3 minutes)

### Change the Hero Tagline

1. Open `components/Hero.tsx` in any text editor
2. Find line 108: `"Engineering Intelligence Into Motion"`
3. Change it to your text
4. Save the file
5. Browser updates automatically!

### Change Colors

1. Open `tailwind.config.ts`
2. Find the `colors:` section
3. Change the hex codes (e.g., `"#06B6D4"` to `"#FF0000"` for red)
4. Save and see changes instantly

### Update Contact Email

1. Open `components/Footer.tsx`
2. Find `am.guidara@gmail.com`
3. Replace with your email
4. Save

## 📁 Understanding the Files

```
clevertec-engineering/
├── app/                    ← All your pages
│   ├── page.tsx           ← Homepage
│   ├── about/             ← About page
│   ├── services/          ← Services pages
│   └── contact/           ← Contact page
├── components/            ← Reusable parts
│   ├── Navigation.tsx     ← Top menu
│   ├── Footer.tsx         ← Bottom footer
│   └── Hero.tsx           ← Homepage hero
├── public/                ← Put images here
│   └── images/            ← Your photos go here
└── README.md              ← Full documentation
```

## 🖼️ Adding Images

1. Put images in `public/images/` folder
2. Use in code like this:
   ```tsx
   <img src="/images/your-photo.jpg" alt="Description" />
   ```

## 🌐 Going Live

When ready to deploy:

1. Read `DEPLOYMENT.md`
2. Push code to GitHub
3. Deploy on Vercel (free!)
4. Your site is live in 5 minutes

## ❓ Common Issues

**"Command not found: npm"**
- Install Node.js (see step 1)

**"Port 3000 is already in use"**
- Close other apps using port 3000
- Or run: `npm run dev -- -p 3001` (uses port 3001)

**Changes not showing**
- Save the file
- Wait 2-3 seconds for hot reload
- If still not working, stop server (Ctrl+C) and run `npm run dev` again

**Errors after `npm install`**
- Delete `node_modules` folder
- Delete `package-lock.json`
- Run `npm install` again

## 📚 Next Steps

✅ **Completed setup? Great!**

Now:
1. Read `CUSTOMIZATION-GUIDE.md` for detailed changes
2. Read `DEPLOYMENT.md` when ready to go live
3. Edit content to match your company
4. Add your images
5. Test everything
6. Deploy!

## 🆘 Need Help?

**Having trouble?**
- Check `README.md` for detailed instructions
- Check `CUSTOMIZATION-GUIDE.md` for specific changes
- Google the error message
- Check Next.js docs: https://nextjs.org/docs

**Site working?**
- Congratulations! 🎉
- Start customizing
- Have fun!

---

**Tips:**
- Save files often (Ctrl+S / Cmd+S)
- Browser auto-refreshes when you save
- Use VS Code for best experience
- Don't be afraid to experiment!

**Ready to make it yours? Let's go! 🚀**
