<div align="center">

# Project : GROW - Plant Shop

**A single page e-commerce landing page for a boutique plant shop, built with React and React-Bootstrap. Features a fading full-screen hero carousel, a fixed-background parallax testimonials section and a fully custom typography and color system layered on top of Bootstrap's component library.**

</div>

---

## 📑 Table of Contents

- [Project Description](#-project-description)
- [How This Project is Made](#-how-this-project-is-made)
- [Features](#-features)
- [Technologies Used](#-technologies-used)
- [Installation](#-installation)
- [React Concepts Covered](#-react-concepts-covered)
- [How It Works](#-how-it-works)
- [Screenshot](#-screenshot)
- [Demo](#-demo)
- [Author](#-author)

---

## 📌 Project Description

GROW is a React landing page for a boutique plant shop. It walks a visitor through a fading hero carousel introducing the brand, a row of trust badges, a "story" section about the business, a row of plant type shortcuts, a featured products grid, a fixed-background testimonials section with client reviews, and a footer with a newsletter signup and social links.

This project was built to practice combining a component library (React-Bootstrap) with a fully custom visual identity serif display type, a signature teal accent color, hover-scale image interactions and a parallax-style fixed background rather than shipping Bootstrap's own default look untouched.

---

## 🚀 How This Project is Made

This project is built using **React**, **React-Bootstrap**, plain **CSS** and **react-icons** to recreate a fully custom-designed **Plant Shop**.

### 🧱 Component Structure

- The app is composed of small, single-responsibility components (`Header`, `Hero`, `About`, `Story`, `Types`, `FeaturedProducts`, `Testimonials`, `Footer`), each importing its own images and icons.
- The **Header** is a transparent, absolutely-positioned `Navbar` that sits directly on top of the hero image, using `variant="light"` combined with a custom `.link` class for its nav-link hover color.
- The **Hero** section renders a fading `Carousel` of full-width background images (`fade`, no controls/indicators), with a separate, absolutely-positioned `Container` layered on top holding the headline, subtext and CTA button — so the caption stays static while only the background image transitions.
- The **About** section is a row of four icon badges (quality, range, service, delivery) built from `react-icons`, each wrapped in a circular tinted background.
- The **Story** section pairs a full-height image with a two-column `Row`/`Col` layout of brand copy and a "Read More" button.
- The **Types** section showcases four plant categories as hoverable, scaling images with an arrow-icon link beneath each.
- The **FeaturedProducts** section is a full-width, off-white `Container fluid` holding a heading + "View All Plants" button and a four-column product grid, each product image scaling on hover.
- The **Testimonials** section uses a `position: fixed` background image with a semi-transparent white overlay (a parallax effect), displaying four testimonial cards in a two-per-row grid, each with a client photo, quote and full name.
- The **Footer** reuses `Navbar`/`Nav` for its link row, a `Form`/`Form.Control`/`Button` newsletter signup, and `react-icons` social icons, closing with a copyright line.

### 🎨 CSS Styling

- A single global rule sets every heading, paragraph, span and div to the serif display font (`"Frank Ruhl Libre"`), giving the whole site its editorial look, while `.link` and `button` are pinned to a separate sans-serif (`Rubik`) for UI text.
- `.img-hover` defines a shared hover-scale transition (`transform: scale(...)`, eased with a custom cubic-bezier curve) reused across the product grid and the plant-types row.
- `.testimonial` uses `background-attachment: fixed` for the parallax effect, with a `::before` pseudo-element layering a translucent white tint over the image so the card text stays readable — this requires `.testimonial` to be `position: relative` so the `::before`'s `position: absolute` anchors correctly.
- `.testimonial-card` gives each review a fixed-size white card floating above the fixed background.
- `button:hover` and `.link:hover` each get their own lightweight transition/color-change rules, kept intentionally simple and fast (short durations) for a snappy, non-laggy feel.

### ⚙️ React Functionality

- Every section is a self-contained functional component with no shared state — content (icons, images, copy) is defined locally where it's used.
- React-Bootstrap's grid system (`Container`, `Row`, `Col`) replaces a hand-rolled CSS grid, using responsive column props (e.g. `md={5}`) to control how testimonial and product cards wrap across breakpoints.
- React-Bootstrap's `Carousel` component handles the hero's automatic slide rotation and fade transition without any custom `useState`/`useEffect` timer logic.
- `react-icons` supplies every icon on the page — trust badges, plant-type arrows, and footer social icons — keeping the project free of custom icon image assets.

---

## ✨ Features

- Fading, auto-rotating hero image carousel with a static overlay caption
- Transparent overlay navbar with custom link hover color
- Four-badge trust/features row (quality, range, service, delivery)
- Brand story section with image + copy layout
- Plant-type showcase row with hover-scale images
- Featured products grid with pricing and hover-scale images
- Parallax (fixed-background) testimonials section with client reviews
- Footer with nav links, newsletter signup form, and social icons

---

## 🔧 Technologies Used

- React (Vite)
- React-Bootstrap
- Bootstrap 5 (CSS)
- JavaScript (ES6+)
- CSS3 (custom typography, transitions, parallax background)
- react-icons

---

## 📥 Installation

### Install Bootstrap & React-Bootstrap

React-Bootstrap provides the component logic (`Navbar`, `Carousel`, `Container`, `Row`, `Col`, `Form`, `Button`, etc.), but relies on Bootstrap's own CSS for styling — both packages are required:

```bash
npm install react-bootstrap bootstrap
```

Then import Bootstrap's compiled CSS once in your app's entry file (`src/main.jsx`), above your own stylesheet so your custom styles can still override Bootstrap's defaults:

```jsx
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
```

### Install React Icons

```bash
npm install react-icons
```

Import individual icons directly from their icon set as needed, e.g.:

```jsx
import { PiPottedPlantFill } from "react-icons/pi";
import { FaTrophy } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
```

### Run the dev server

```bash
npm run dev
```

---

## 📚 React Concepts Covered

- Functional components
- Component composition and single-responsibility components
- React-Bootstrap's grid system (`Container`, `Row`, `Col`) and responsive column props
- Layered/stacked layouts using `position: relative` + `position: absolute` (hero caption, testimonial overlay)
- Static asset imports (images, icons)
- Third-party component libraries (React-Bootstrap) combined with custom CSS overrides

---

## 🔄 How It Works

### 🌿 Header
- Renders as a transparent navbar absolutely positioned over the hero carousel, with nav links that shift to a teal accent color on hover.

### 🖼️ Hero
- Automatically fades between three full-width background images while a static headline, subtext and "Shop Now" button remain fixed in place on top, layered via `position: absolute`.

### 🏆 About
- Displays four feature badges (quality, range, service, delivery), each an icon in a circular tinted background next to a short label.

### 📖 Story
- Pairs a tall brand photo with a two-column layout of "Our Story" copy and a "Read More" call to action.

### 🪴 Types
- Shows four plant categories as images that scale slightly on hover, each paired with a labeled arrow link.

### 🛒 Featured Products
- Displays four products in a grid on an off-white background, each with a hover-scale image, name and price, alongside a "View All Plants" button.

### 💬 Testimonials
- A fixed background image with a translucent white overlay sits behind four client testimonial cards (photo, quote, full name), arranged two per row.

### 📬 Footer
- Repeats the main nav links, offers a newsletter signup form (email input + subscribe button), displays social media icons, and closes with a copyright line.

---

## 📸 Screenshot

### Full Page
<img src="src/assets/output/output.png" width="800" alt="GROW Plant Shop">

---

## 🎬 Demo

| | |
|---|---|
| 🔗 Live Demo | [Grow - Plant Shop](https://plants-website-project.netlify.app/) |
| 🎥 Project Walkthrough | [Project Explanation](https://drive.google.com/file/d/10v1F8i2jPsA-1gUysQwj8MKI6ZNwEAiD/view?usp=sharing) |
| 🎥 Project Recording | [Project Video](https://drive.google.com/file/d/1KfMAKALMrzVHdSfqWLxojwLN0n_JvYCB/view?usp=sharing) |

---

## 💻 Author

<div align="center">

**Sakina Mufaddal Sendhi**

[![GitHub](https://img.shields.io/badge/GitHub-sakinasendhi52-181717?style=for-the-badge&logo=github)](https://github.com/sakinasendhi52)

⭐ Thank you for visiting this repository!

</div>
