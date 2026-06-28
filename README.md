# Marka — E-Commerce Website

A responsive online shopping app built with React, Tailwind CSS, the Context API, and a REST API.

## Features

- **Product catalog** pulled live from the [Fake Store API](https://fakestoreapi.com)
- **Search** by product name/category (synced to the URL, so results are shareable/bookmarkable)
- **Category filtering + sorting** (price, name)
- **Shopping cart** powered by Context API + `useReducer`, persisted to `localStorage` so it survives a refresh
- **Product detail pages** with live data per item
- **Fully responsive** — mobile, tablet, and desktop layouts
- **Loading skeletons** and empty/error states

## Tech Stack

- React 19 + Vite
- React Router 7
- Tailwind CSS 4
- Context API (no Redux/external state library)
- REST API (Fake Store API)

## Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`.

### Build for production

```bash
npm run build
npm run preview   # preview the production build locally
```

## Project Structure

```
src/
  api/products.js          # REST API calls (fetch products, categories, single product)
  context/CartContext.jsx  # Cart state via Context API + useReducer, persisted to localStorage
  components/              # Navbar, Footer, ProductCard, loading skeleton
  pages/                   # Home, Shop, ProductDetail, Cart
  App.jsx                  # Route definitions
  main.jsx                 # App entry point, providers
```

## Deploying to Vercel

1. Push this project to a GitHub repo.
2. Go to vercel.com -> New Project -> import the repo.
3. Vercel auto-detects Vite. Leave the default build settings:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Click Deploy.

Or via CLI:

```bash
npm install -g vercel
vercel
```

## Notes

- Swap `BASE_URL` in `src/api/products.js` to point at your own backend/REST API later. Every component already consumes data through that one file, so it's a one-line change.
- Cart data is stored in `localStorage` under the key `marka-cart`.
