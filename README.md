<<<<<<< HEAD
# Archana Kolli — Personal Portfolio

> A fully responsive, animated personal portfolio website built with React + Vite + Tailwind CSS + Framer Motion.

**Live Site:** [your-deployed-url.vercel.app](#) ← update after deployment

---

## 👩‍💻 Author

**Archana Kolli** — CS Undergraduate | Software Engineering Intern Aspirant  
Aditya College of Engineering & Technology, Kakinada (CGPA: 8.9)

---

## 🚀 Tech Stack

| Category | Technology |
|---|---|
| Framework | React 18 + Vite 5 |
| Styling | Tailwind CSS 3 |
| Animations | Framer Motion 11 |
| Icons | React Icons 5 |
| Fonts | Google Fonts (Syne + DM Sans + JetBrains Mono) |
| Deployment | Vercel (recommended) |

---

## 📦 Features

- ✅ Fully responsive — Mobile (375px), Tablet (768px), Desktop (1280px)
- ✅ Sticky navigation with mobile hamburger menu
- ✅ Hero parallax scrolling effect (Framer Motion `useScroll` + `useTransform`)
- ✅ 3+ on-scroll reveal animations (custom `IntersectionObserver` hook)
- ✅ Staggered project card animations
- ✅ Dark glassmorphism theme with gradient accents
- ✅ `prefers-reduced-motion` accessibility support
- ✅ SEO meta tags in `index.html`
- ✅ Clean component architecture
- ✅ Contact form with status feedback

---

## 🛠️ Local Development Setup

### Prerequisites
- **Node.js** v18+ ([download](https://nodejs.org))
- **npm** v9+ (comes with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/kolliarchana156/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The site will be available at **http://localhost:5173**

### Build for Production

```bash
npm run build
```

Output is in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

---

## 🌐 Deployment (Vercel)

1. Push your repository to GitHub.
2. Go to [vercel.com](https://vercel.com) and sign in.
3. Click **"Add New Project"** → Import your GitHub repo.
4. Vercel auto-detects Vite — leave all settings as default.
5. Click **Deploy**.
6. Every push to `main` triggers a new deployment automatically.

---

## 📂 Project Structure

```
portfolio/
├── public/                 # Static assets
├── src/
│   ├── components/         # React components
│   │   ├── Navbar.jsx      # Sticky navigation
│   │   ├── Hero.jsx        # Hero + parallax blobs
│   │   ├── About.jsx       # Bio + education + stats
│   │   ├── Skills.jsx      # Tech stack + DSA stats
│   │   ├── Projects.jsx    # Project cards
│   │   ├── Experience.jsx  # Work experience + certs
│   │   ├── Contact.jsx     # Contact form + links
│   │   └── Footer.jsx      # Footer
│   ├── hooks/
│   │   └── useAnimations.js  # Custom scroll + mouse hooks
│   ├── data.js             # All portfolio content
│   ├── App.jsx             # Root component
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles + Tailwind
├── index.html              # SEO meta tags
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## ✉️ Contact Form Integration

The contact form currently simulates a send with a delay. To enable real email:

1. Sign up at [EmailJS](https://www.emailjs.com)
2. Install: `npm install @emailjs/browser`
3. Replace the `handleSubmit` function in `Contact.jsx` with:

```js
import emailjs from '@emailjs/browser'

const handleSubmit = async (e) => {
  e.preventDefault()
  setStatus('sending')
  try {
    await emailjs.send(
      'YOUR_SERVICE_ID',
      'YOUR_TEMPLATE_ID',
      { from_name: form.name, reply_to: form.email, message: form.message },
      'YOUR_PUBLIC_KEY'
    )
    setStatus('sent')
  } catch {
    setStatus('error')
  }
}
```

---

## 📊 Lighthouse Targets

| Category | Target |
|---|---|
| Performance | ≥ 80 |
| Accessibility | ≥ 90 |
| Best Practices | ≥ 90 |
| SEO | ≥ 85 |

---

## 📄 License

MIT — feel free to use this as inspiration. Credit appreciated!
=======
# MyPortfolio
>>>>>>> d452cb2d2e54e9afb2454b6a26223b2bab407919
