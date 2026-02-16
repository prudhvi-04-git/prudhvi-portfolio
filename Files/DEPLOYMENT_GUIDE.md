# Portfolio Deployment Guide

## 🎯 Quick Start - 3 Steps to Live Website

### Step 1: Prepare Your Files

1. Create a new folder on your computer called `prudhvi-portfolio`
2. Copy all the files I've created into this folder:
   - `index.html`
   - `main.jsx`
   - `portfolio.jsx`
   - `package.json`
   - `vite.config.js`
   - `.gitignore`
   - `vercel.json`
   - `README.md`

3. Create a `public` folder inside `prudhvi-portfolio`
4. Place these files in the `public` folder:
   - Your profile photo (rename to `Prudhvi.jpeg`)
   - Your resume PDF (rename to `Prudhvi_Raju_Vanka_Resume.pdf`)

### Step 2: Set Up GitHub Repository

1. Go to [github.com](https://github.com) and sign in
2. Click the "+" icon → "New repository"
3. Name it: `prudhvi-portfolio`
4. Make it Public
5. Click "Create repository"

6. Open Terminal/Command Prompt and navigate to your folder:
```bash
cd path/to/prudhvi-portfolio
```

7. Initialize Git and push to GitHub:
```bash
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/prudhvi-portfolio.git
git push -u origin main
```

### Step 3: Deploy to Vercel (Easiest & Free)

#### Option A: Using Vercel Dashboard (Recommended)

1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up" → Continue with GitHub
3. Authorize Vercel to access your GitHub
4. Click "New Project"
5. Import `prudhvi-portfolio` repository
6. Click "Deploy"
7. Wait 2-3 minutes
8. Your site is live! 🎉

#### Option B: Using Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
cd prudhvi-portfolio
vercel
```

4. Follow the prompts:
   - Set up and deploy? **Y**
   - Which scope? **Your account**
   - Link to existing project? **N**
   - Project name? **prudhvi-portfolio**
   - Directory? **.** (current directory)
   - Override settings? **N**

5. Your site is live!

## 🎨 Customization After Deployment

### Update Profile Photo
1. Replace `public/Prudhvi.jpeg` with your new photo
2. Push to GitHub:
```bash
git add public/Prudhvi.jpeg
git commit -m "Update profile photo"
git push
```
3. Vercel auto-deploys in 1-2 minutes

### Update Resume
1. Replace `public/Prudhvi_Raju_Vanka_Resume.pdf`
2. Push to GitHub (same as above)

### Update Content
1. Edit `portfolio.jsx`
2. Change text, projects, skills, etc.
3. Push to GitHub
4. Vercel auto-deploys

## 🔗 Getting Your Live URL

After deployment, Vercel gives you:
- **Default URL**: `prudhvi-portfolio.vercel.app`
- **Custom Domain** (optional): You can add your own domain in Vercel settings

## 🐛 Troubleshooting

### Build Fails
**Problem**: Deployment fails with build errors
**Solution**: 
```bash
# Test locally first
npm install
npm run dev
# If it works locally, it will work on Vercel
```

### Images Not Loading
**Problem**: Profile photo or resume doesn't load
**Solution**: 
- Ensure files are in the `public` folder
- Check file names match exactly (case-sensitive)
- In `portfolio.jsx`, image path should be `/Prudhvi.jpeg`

### Resume Download Not Working
**Solution**: 
- File must be in `public` folder as `Prudhvi_Raju_Vanka_Resume.pdf`
- The download button in code points to `/Prudhvi_Raju_Vanka_Resume.pdf`

## 📱 Alternative Deployment Options

### Netlify
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop the `dist` folder (after running `npm run build`)
3. Your site is live!

### GitHub Pages
```bash
npm install --save-dev gh-pages
```

Add to `package.json` scripts:
```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist",
"homepage": "https://YOUR-USERNAME.github.io/prudhvi-portfolio"
```

Deploy:
```bash
npm run deploy
```

## ✅ Post-Deployment Checklist

- [ ] Site loads correctly
- [ ] Profile photo displays
- [ ] Resume downloads
- [ ] All sections visible
- [ ] Mobile responsive (test on phone)
- [ ] Contact form works (if using form service)
- [ ] Social links work
- [ ] Navigation works
- [ ] Animations smooth
- [ ] No console errors

## 🚀 Performance Tips

1. **Optimize Images**: Use tools like [tinypng.com](https://tinypng.com) to compress your profile photo
2. **Test Speed**: Use [PageSpeed Insights](https://pagespeed.web.dev)
3. **Check Mobile**: Use Chrome DevTools device simulator

## 📧 Need Help?

If you encounter issues:
1. Check the browser console (F12) for errors
2. Review Vercel deployment logs
3. Ensure all file paths are correct
4. Make sure dependencies installed correctly

## 🎉 You're Done!

Your portfolio is now live and professional. Share your URL:
- On LinkedIn
- On your resume
- With recruiters
- In job applications

**Example URLs:**
- `https://prudhvi-portfolio.vercel.app`
- `https://prudhviraju.dev` (if you buy a custom domain)

---

Remember: Every push to GitHub automatically deploys to Vercel. Update anytime!
