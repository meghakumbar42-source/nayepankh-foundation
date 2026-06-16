# NayePankh Foundation — Official Website

A modern, premium, fully responsive NGO website built with **React + Vite + Tailwind CSS + Framer Motion**.

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18 or higher
- npm v9 or higher

### Installation

```bash
# 1. Navigate to the project folder
cd nayepankh

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📦 Build for Production

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
nayepankh/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Sticky glassmorphism navbar
│   │   ├── Footer.jsx          # Full footer with certifications
│   │   ├── AnimatedSection.jsx # Scroll-reveal wrapper
│   │   ├── CounterNumber.jsx   # Animated number counter
│   │   └── ScrollToTop.jsx     # Route scroll-to-top
│   ├── pages/
│   │   ├── Home.jsx            # Hero, trust stats, programs preview
│   │   ├── About.jsx           # Story, timeline, mission, vision
│   │   ├── Programs.jsx        # 7 program cards with modal detail
│   │   ├── CommunityImpact.jsx # Masonry gallery with lightbox
│   │   └── Volunteer.jsx       # Application form with validation
│   ├── App.jsx                 # Router + dark mode
│   ├── main.jsx
│   └── index.css               # Tailwind + custom utilities
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## ✨ Features

- **Dark Mode** — Toggle with the moon/sun icon in the navbar
- **Framer Motion Animations** — Fade-up, stagger, counters, hover lifts
- **Masonry Gallery** — CSS columns with lightbox preview
- **Program Modals** — Click any program card for detailed view
- **Volunteer Form** — Full validation + success animation
- **Glassmorphism Navbar** — Blurs on scroll, mobile hamburger
- **Animated Counters** — Numbers count up on scroll into view
- **Fully Responsive** — Mobile 320px → Desktop 1440px+

---

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI library |
| Vite 5 | Build tool |
| Tailwind CSS 3 | Utility CSS |
| Framer Motion 11 | Animations |
| React Router 6 | Client-side routing |
| Lucide React | Icons |

---

## 📝 Notes

- Images are sourced from [Unsplash](https://unsplash.com) with NGO-appropriate themes
- Phone number is intentionally shown as "Available on Official Website"
- The volunteer form simulates submission (no backend required for the demo)
- To connect a real backend, replace the `setTimeout` in `Volunteer.jsx` with your API call

---

## 🏛 Organization

**NayePankh Foundation**
- Founded: 28 March 2021
- Registered: UP Government
- Certifications: 80G & 12A
- Email: contact@nayepankh.com
