# ShopEase — React E-Commerce Storefront

A responsive e-commerce front end built with React and the free Fake Store API. It demonstrates reusable components, props, hooks, React Router, Context API, and localStorage cart persistence.

## Features
- Product listing fetched from Fake Store API
- Product detail route with full product information
- Search by title, category filtering, and price sorting
- Loading, error, and no-results states
- Add to cart from product cards and details
- Increase/decrease quantity, remove items, and calculate totals
- Live cart badge and cart persistence with localStorage
- Responsive layouts for mobile, tablet, and desktop
- 404 page for unknown routes

## Tech stack
React, Vite, React Router, Context API, JavaScript, CSS, Fake Store API.

## Run locally
1. Install Node.js (LTS).
2. Download or clone this repository.
3. Open the project folder in a terminal.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open the local URL shown by Vite.

## Build
Run `npm run build`. The production files are created in `dist/`.

## API
- `https://fakestoreapi.com/products`
- `https://fakestoreapi.com/products/categories`
- `https://fakestoreapi.com/products/:id`

## Deployment
Push the project to a public GitHub repository and import it into Vercel or Netlify. Use `npm run build` as the build command and `dist` as the output directory.

## Suggested meaningful Git commits
1. Initialize Vite React project
2. Add app entry point and global styles
3. Create responsive navbar and routing
4. Add cart context and localStorage persistence
5. Build reusable product card
6. Fetch products from Fake Store API
7. Add loading and error states
8. Add category filtering
9. Add product search
10. Add price sorting
11. Build product details page
12. Build cart quantity and total calculations
13. Add empty cart and 404 pages
14. Polish responsive styles and README

## AI usage note
AI assistance was used to help scaffold the project, explain React patterns, and draft styling. Review and understand each component, test the app, and personalize the design before submission.
