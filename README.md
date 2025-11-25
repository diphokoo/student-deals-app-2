# Student Deals App 2

A modern, responsive React.js application for student deals and services built with Tailwind CSS.

## Features

- **Responsive Design**: Mobile-first approach with responsive grid layout
- **Real-time Search**: Filter products by name and description
- **Category Filtering**: Browse products by category (Food, Tech, Fashion, Books, Services)
- **Modern UI**: Clean design with gradient backgrounds and card-based layout
- **Sticky Navigation**: Fixed header with mobile hamburger menu

## Tech Stack

- React.js 18
- Tailwind CSS
- Inter Font (Google Fonts)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── components/
│   ├── Header.js          # Navigation header with mobile menu
│   ├── HeroSection.js     # Hero banner with search
│   ├── CategoryTabs.js    # Category filter tabs
│   ├── ProductCard.js     # Individual product card
│   └── ProductGrid.js     # Product grid layout
├── data/
│   └── products.js        # Sample product data
├── App.js                 # Main application component
└── index.css             # Tailwind CSS imports
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App

## Responsive Breakpoints

- **Mobile**: ≤767px (1-2 column grid)
- **Tablet**: 768-1023px (2 column grid)
- **Desktop**: ≥1024px (3 column grid)