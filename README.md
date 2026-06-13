# Grand Theft Auto VI — Cinematic Landing Page

A premium, high-fidelity, scroll-driven cinematic landing page clone for **Grand Theft Auto VI**. Built using modern frontend technologies and advanced GreenSock (GSAP) ScrollTrigger animations, this website replicates the official design and cinematic motion.

---

## 🚀 Live Demo
🌐 [https://Muzammil309.github.io/gta-vi-website/](https://Muzammil309.github.io/gta-vi-website/)

---

## 🛠️ Technology Stack

*   **Core**: React 19 + Vite 6
*   **Styling**: Tailwind CSS v4 (Vanilla CSS variables / `@theme` directives)
*   **Animations**: GreenSock Animation Platform (GSAP)
    *   `ScrollTrigger` (for scroll-tied progress scrubbing)
    *   `@gsap/react` (React wrapper for GSAP contexts/timelines)
*   **Responsive Utilities**: `react-responsive` (media queries for responsive viewport dimensions)

---

## ✨ Key Features

1.  **Zoom-Out Image Masking**:
    *   The hero section features a custom SVG text mask (`big-hero-text.svg`) of the word "GRAND THEFT AUTO".
    *   At the start, the mask is scaled up to `12000%` (fully covering the viewport with no black side-bars on any aspect ratio) and zooms out smoothly on scroll to reveal the title logo.
2.  **Synchronized Video Scrubbing**:
    *   Multiple cinematic trailer video sections are pinned in place.
    *   Video playback is synced frame-by-frame directly to the scrollbar scrubbing progress.
3.  **Parallax Character Biographies**:
    *   Protagonist bios for **Jason** and **Lucia** feature multi-column card layouts that slide and overlap at varying rates (parallax scrolling).
4.  **Glassmorphism & Radial Gradients**:
    *   Features rich dark color scales, vibrant pink/orange gradients, custom loading masks, and premium micro-interactions.
5.  **Bidirectional GSAP Scrubbing**:
    *   Clean timeline animation transitions that reverse correctly and smoothly when scrolling back upwards.

---

## 📦 Getting Started

### Prerequisites
*   Node.js (v18 or higher)
*   npm or yarn

### Installation
1.  Clone the repository:
    ```bash
    git clone https://github.com/Muzammil309/gta-vi-website.git
    cd gta-vi-website
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
    The application will be running at `http://localhost:5173/` (or the next available port).

### Building for Production
To build the static assets for deployment:
```bash
npm run build
```
The output will be generated in the `dist/` directory.
