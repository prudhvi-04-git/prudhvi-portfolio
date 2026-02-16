# Prudhvi Raju Vanka - Portfolio Website

A premium, AI-first futuristic portfolio showcasing my skills as a Frontend-Focused Full-Stack Developer and AI Enthusiast.

## 🚀 Features

- **Modern Tech Stack**: React + Vite for blazing-fast performance
- **Futuristic Design**: Dark theme with neon blue accents and glassmorphism
- **Responsive**: Mobile-first approach, works on all devices
- **Optimized**: Lazy loading, image optimization, and performance-focused
- **SEO Ready**: Complete meta tags and Open Graph support
- **Accessible**: WCAG compliant with proper color contrast

## 🛠 Tech Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Icons**: Lucide React
- **Styling**: Pure CSS with custom properties
- **Animations**: CSS animations and transitions

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd prudhvi-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## 🌐 Deployment

### Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

### Netlify

1. Build the project:
```bash
npm run build
```

2. Deploy the `dist` folder to Netlify

### GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to package.json:
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

3. Deploy:
```bash
npm run deploy
```

## 📁 Project Structure

```
prudhvi-portfolio/
├── index.html          # Entry HTML file
├── main.jsx           # React entry point
├── portfolio.jsx      # Main portfolio component
├── package.json       # Dependencies and scripts
├── vite.config.js     # Vite configuration
└── public/            # Static assets
    ├── Prudhvi.jpeg   # Profile photo
    └── Prudhvi_Raju_Vanka_Resume.pdf
```

## 🎨 Customization

### Colors
The color scheme uses CSS variables defined in the portfolio.jsx file:
- Primary: `#3B82F6` (Blue)
- Background: `#0A0F1F` (Dark Navy)
- Text: `#E8EDF4` (Light Gray)

### Content
All content is centralized in the `portfolio.jsx` component. Update the following sections:
- Personal information
- Projects
- Skills
- Experience
- Contact details

## 📱 Sections

1. **Hero**: Introduction with animated typing effect
2. **About**: Education and background
3. **Skills**: Technical expertise organized by category
4. **Projects**: Detailed project showcases with metrics
5. **Experience**: Professional timeline
6. **Certifications**: Achievements and certifications
7. **Why Hire Me**: Value proposition
8. **Contact**: Multiple ways to get in touch

## ⚡ Performance Optimizations

- Lazy loading for images
- Code splitting
- Optimized bundle size
- CSS-only animations (no heavy libraries)
- Smooth scroll behavior
- Intersection Observer for scroll animations

## 🔧 Development

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Local Development
```bash
npm run dev
```
Visit `http://localhost:5173`

### Production Build
```bash
npm run build
```
Outputs to `dist/` folder

## 📄 License

MIT License - Feel free to use this portfolio as a template for your own!

## 📞 Contact

- **Email**: prudhviraju.v04@gmail.com
- **LinkedIn**: [linkedin.com/in/prudhvi-raju-v](https://linkedin.com/in/prudhvi-raju-v)
- **GitHub**: [github.com/prudhvi-04-git](https://github.com/prudhvi-04-git)
- **Phone**: +91 93988-45061

---

Built with ❤️ by Prudhvi Raju Vanka
