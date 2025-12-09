
# 🍕 Papa John's Pizza Menu App

A simple, clean React app that displays a pizza menu with a warm, minimal design.  
The layout shows two pizzas per row on desktop, centered on the page, and stacks nicely on smaller screens.

---

## ✨ Features

- 🕒 **Open / Closed logic**  
  - The app is **open** between **12:00 and 24:00** (midnight).  
  - Outside this range, it shows a **“We’re currently closed”** message.

- 🍕 **Dynamic pizza list**
  - Pizzas are stored in an array and rendered via `.map()`.
  - Each pizza shows:
    - Name  
    - Ingredients (fully readable, no truncation)  
    - Price  
    - Image  
    - “Sold out” state (dimmed + badge style)

- 🎨 **Custom styling (no Bootstrap)**
  - Warm theme using CSS variables.
  - Two pizzas per row, centered using Flexbox.
  - Mobile-friendly: single-column layout on small screens.
  - Hover effect on pizza items for a subtle interactive feel.

---

## 🧱 Tech Stack

- [React](https://reactjs.org/)
- Plain CSS (no UI library)
- Google Font: `Roboto Mono`

---

## 📁 Project Structure (simplified)

```bash
src/
  App.jsx
  styles.css
public/
  pizzas/
    focaccia.jpg
    margherita.jpg
    spinaci.jpg
    funghi.jpg
    salamino.jpg
    prosciutto.jpg
