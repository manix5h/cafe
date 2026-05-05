# ☕ Mama Banji Cafe & Tea Corner — Website

React + Tailwind CSS se bani ek full cafe website.

## Project Structure

```
mama-banji-cafe/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.jsx       # Fixed top nav with mobile menu
│   │   ├── Hero.jsx         # Landing section with stats
│   │   ├── About.jsx        # Cafe story section
│   │   ├── Menu.jsx         # Tabbed menu (Chai / Fast Food / Snacks)
│   │   ├── Gallery.jsx      # Photo grid
│   │   ├── Contact.jsx      # Info + contact form
│   │   └── Footer.jsx       # Footer
│   ├── data/
│   │   └── menuData.js      # Saare menu items yahan hain
│   ├── App.jsx
│   ├── index.js
│   └── index.css
├── tailwind.config.js
└── package.json
```

## Setup karo (Step by Step)

### 1. Dependencies install karo

```bash
npm install
```

### 2. Tailwind CSS install karo (agar pehle se nahi hai)

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### 3. Dev server chalao

```bash
npm start
```

Browser mein `http://localhost:3000` khulega.

### 4. Production build banao

```bash
npm run build
```

---

## Customize karo

### Menu items badlein
`src/data/menuData.js` file mein jaake items add/edit karo.

### Colors badlein
`tailwind.config.js` mein `chai` color scale modify karo.

### Phone / Address badlein
`src/components/Contact.jsx` mein `info` array mein apna number/address daalo.

### Cafe ka naam badlein
`src/components/Navbar.jsx` aur `src/components/Footer.jsx` mein text update karo.

---

## Tech Stack

- **React 18** — UI framework
- **Tailwind CSS** — Styling
- **Google Fonts** — Playfair Display + DM Sans

---

Banaya gaya ❤️ aur ☕ ke saath.
