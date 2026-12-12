# TechStore Pro

A full-stack MERN electronics storefront built as a personal portfolio project by **John Kalumba**. The application demonstrates React product discovery, cart and wishlist state, customer authentication, order workflows, an Express REST API, MongoDB models, and an administration area.

> **Demo status:** This is a personal development project, not an operating retail business. It is not currently configured to accept real customer payments. Product catalogue entries may use a designed fallback illustration until real product photographs are supplied. Do not enter real payment details or rely on demo inventory, pricing, orders, or account data for a purchase.

## Live links

- **Frontend:** https://techstore-pro-two.vercel.app/
- **Backend API:** https://techstore-pro-zonk.onrender.com/
- **API health:** https://techstore-pro-zonk.onrender.com/health
- **Repository:** https://github.com/JohnkayFundz/techstore-pro
- **Portfolio:** https://johnkay-fundz-showcase.vercel.app/

The frontend is deployed to Vercel. The Express API is hosted separately on Render and connects to MongoDB Atlas. The frontend requires the `VITE_API_URL` build environment variable.

## Current capabilities

### Storefront
- Responsive React interface and client-side routing
- Product catalogue, category browsing, search and sorting
- Product details and image gallery
- Cart and wishlist state
- Customer registration, sign-in and protected account routes
- Order creation, order history and order lifecycle screens
- Recently viewed products and customer-facing UI feedback

### Administration
- Protected admin routes and role-aware access
- Dashboard and store statistics
- Product and inventory management
- Order lifecycle management
- User management and store settings
- Image upload integration through Cloudinary

### Backend and security
- Express REST API with MongoDB/Mongoose
- Password hashing and JWT-based authentication
- Cookie-aware requests, CSRF protection and CORS allow-list
- Helmet security headers, compression and API rate limiting
- Health endpoint reports application/database readiness

## Technology

| Layer | Tools |
|---|---|
| Frontend | React 19, Vite 8, React Router, Context API |
| UI | CSS, Framer Motion, Lucide, React Icons |
| API | Axios |
| Backend | Node.js, Express 5 |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs |
| Media | Cloudinary |
| Hosting | Vercel (frontend), Render (API) |
| Quality | ESLint, Node test runner, GitHub Actions |

## Repository layout

```text
techstore-pro/
├── .github/workflows/ci.yml
├── public/                 # Static assets and product fallback
├── scripts/                # Project scripts
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   └── server.js
├── src/
│   ├── api/
│   ├── components/
│   ├── context/
│   ├── pages/
│   └── utils/
├── .env.example
├── package.json
└── README.md
```

## Run locally

Use Node.js 22 LTS (or a supported current Node release) and npm.

### 1. Install dependencies

From the repository root:

```bash
npm install
cd server
npm install
cd ..
```

### 2. Configure the frontend

Copy the root `.env.example` to `.env` and set:

```env
VITE_API_URL=http://localhost:5000/api
```

For a deployed frontend, set `VITE_API_URL=https://techstore-pro-zonk.onrender.com/api` in the Vercel project environment before building.

### 3. Configure the API

Copy `server/.env.example` to `server/.env`. Supply your own values for:

- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: a strong random secret (at least 32 characters in production)
- `CLIENT_URL`: exact frontend origin, e.g. `http://localhost:5173` locally or the Vercel production origin
- Cloudinary credentials: required for production image uploads
- OpenAI key: only if the optional AI assistant is enabled

Never commit real `.env` files, API keys, database URIs, or JWT secrets.

### 4. Start the API

In one terminal:

```bash
cd server
npm run dev
```

The API listens on `http://localhost:5000` by default. Check `http://localhost:5000/health` after the database connects.

### 5. Start the frontend

In a second terminal, from the repository root:

```bash
npm run dev
```

Vite normally serves the app at `http://localhost:5173`.

## Quality checks

From the repository root:

```bash
npm test
npm run lint
npm run build
```

The GitHub Actions workflow runs frontend lint checks, product-image utility unit tests, a Vite production build, and backend JavaScript syntax validation on pushes and pull requests to `main`.

## Deployment configuration

### Vercel frontend
- Repository: `JohnkayFundz/techstore-pro`
- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Required environment variable: `VITE_API_URL`

### Render backend
- Repository: `JohnkayFundz/techstore-pro`
- Root directory: `server`
- Build command: `npm install`
- Start command: `npm start`
- Set `NODE_ENV=production`, `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL`, and the Cloudinary variables in the Render environment.
- The `/health` endpoint returns HTTP 200 only when MongoDB is connected.

Do not paste secrets into GitHub issues, source files, or chat messages.

## Product images

Product records that still contain the legacy `/placeholder-product.png` value are normalized to the SVG fallback by the frontend image helper. Failed remote images also fall back in product cards. The fallback is an illustration, not a product photograph. To make the catalogue presentation-ready, add licensed product photographs and upload them through the configured Cloudinary workflow; verify each image URL before associating it with a product.

## Payments and commercial use

No payment gateway is currently configured. Checkout/order screens demonstrate application workflows only. A real store launch would require a verified payment provider integration, webhook signature verification, idempotent payment/order reconciliation, production secrets, tested shipping/tax/refund rules, privacy/terms pages, and end-to-end testing. These steps are intentionally not activated in this personal demo.

## Developer

**John Kalumba** — self-taught React and Full-Stack JavaScript Developer.

- Portfolio: https://johnkay-fundz-showcase.vercel.app/
- GitHub: https://github.com/JohnkayFundz

## License

MIT
