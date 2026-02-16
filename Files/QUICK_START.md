# 🚀 Quick Start - Get Your Portfolio Live in 5 Minutes!

## What You Have
A complete, production-ready portfolio website with:
- Modern React + Vite setup
- Futuristic dark theme with neon accents
- Fully responsive design
- Your profile photo and resume included
- Ready to deploy to Vercel (free hosting)

## Files Overview
```
prudhvi-portfolio/
├── 📄 index.html                    # Main HTML file
├── 📄 main.jsx                      # React entry point
├── 📄 portfolio.jsx                 # Your complete portfolio (all sections here!)
├── 📄 package.json                  # Dependencies
├── 📄 vite.config.js               # Build configuration
├── 📄 vercel.json                   # Deployment config
├── 📄 .gitignore                    # Git ignore rules
├── 📄 README.md                     # Detailed documentation
├── 📄 DEPLOYMENT_GUIDE.md          # Step-by-step deployment
└── 📁 public/
    ├── 🖼️ Prudhvi.jpeg              # Your profile photo
    ├── 📑 Prudhvi_Raju_Vanka_Resume.pdf  # Your resume
    └── 🎨 favicon.svg               # Site icon
```

## 🎯 Option 1: Deploy to Vercel (Recommended - 5 Minutes)

### Step 1: Create GitHub Account (if you don't have one)
1. Go to [github.com](https://github.com)
2. Click "Sign up"
3. Follow the registration process

### Step 2: Upload Files to GitHub
1. Go to [github.com/new](https://github.com/new)
2. Repository name: `prudhvi-portfolio`
3. Make it **Public**
4. Click "Create repository"
5. On the next page, click "uploading an existing file"
6. Drag and drop ALL your portfolio files (including the public folder)
7. Click "Commit changes"

### Step 3: Deploy to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up" → Continue with GitHub
3. Authorize Vercel
4. Click "Import Project"
5. Select `prudhvi-portfolio`
6. Click "Deploy"
7. Wait 2 minutes... ✨ **Your site is LIVE!**

Your URL will be: `https://prudhvi-portfolio.vercel.app`

## 💻 Option 2: Run Locally First (Test Before Deploy)

### Prerequisites
- Install [Node.js](https://nodejs.org/) (version 16 or higher)

### Steps
1. Open Terminal/Command Prompt
2. Navigate to your portfolio folder:
```bash
cd path/to/prudhvi-portfolio
```

3. Install dependencies:
```bash
npm install
```

4. Start development server:
```bash
npm run dev
```

5. Open browser to: `http://localhost:5173`

6. When satisfied, follow Option 1 to deploy!

## 🎨 Quick Customizations

### Change Colors
Open `portfolio.jsx` and find these values:
- Primary Blue: `#3B82F6` → Change to your preferred color
- Background: `#0A0F1F` → Change for different mood
- Accent: `#60A5FA` → Secondary color

### Update Content
All content is in `portfolio.jsx`:
- **Line ~150**: Hero section (name, title, description)
- **Line ~250**: About section
- **Line ~350**: Skills
- **Line ~450**: Projects (add/remove/edit)
- **Line ~650**: Experience
- **Line ~750**: Contact info

### Replace Photo
1. Replace `public/Prudhvi.jpeg` with your new photo
2. Keep the same filename OR update line 144 in `portfolio.jsx`

### Update Resume
1. Replace `public/Prudhvi_Raju_Vanka_Resume.pdf`
2. Keep the same filename OR update line 72 in `portfolio.jsx`

## 🔗 Custom Domain (Optional)

After deploying to Vercel:
1. Buy a domain (namecheap.com, godaddy.com, etc.)
2. In Vercel dashboard → Settings → Domains
3. Add your custom domain
4. Follow Vercel's DNS instructions
5. Your site will be at `yourname.com`!

## 📱 Share Your Portfolio

Once live, share it on:
- LinkedIn profile (Featured section + Website field)
- Resume (under contact information)
- GitHub profile README
- Email signature
- Job applications

## ⚡ Pro Tips

1. **Update Regularly**: Add new projects, skills, achievements
2. **SEO**: Vercel automatically handles SEO, but you can enhance by updating meta tags in `index.html`
3. **Analytics**: Add Google Analytics by creating a free account and adding tracking code to `index.html`
4. **Custom Email**: Use a custom domain email (yourname@yourdomain.com) with Google Workspace or Zoho

## 🆘 Common Issues

### "npm: command not found"
→ Install Node.js from [nodejs.org](https://nodejs.org/)

### "Port 5173 already in use"
→ Close other development servers or change port in `vite.config.js`

### Images not loading
→ Ensure files are in `public` folder with correct names

### Build fails on Vercel
→ Test locally first: `npm install` then `npm run build`

## ✅ Deployment Checklist

Before sharing your portfolio:
- [ ] Test on desktop browser
- [ ] Test on mobile (use Chrome DevTools device simulator)
- [ ] Click all navigation links
- [ ] Download resume works
- [ ] Contact links work
- [ ] No console errors (press F12 in browser)
- [ ] Smooth animations
- [ ] Fast loading

## 🎉 You're All Set!

Your portfolio is professional, modern, and ready to impress recruiters!

**Next Steps:**
1. Deploy to Vercel (5 minutes)
2. Add URL to LinkedIn
3. Share with recruiters
4. Apply for jobs confidently! 💼

---

**Need Help?**
- Read `DEPLOYMENT_GUIDE.md` for detailed instructions
- Read `README.md` for technical documentation
- Check Vercel documentation: [vercel.com/docs](https://vercel.com/docs)

**Good luck with your job search! 🚀**
