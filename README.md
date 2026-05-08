# Resume 5 Next.js Portfolio

This is the Next.js migration of the previous React/Vite portfolio. The public frontend keeps the same portfolio structure and assets, while the project is now prepared as a full-stack app with protected dashboard routes, MongoDB-backed content, and contact-message storage.

## Stack

- Next.js App Router
- React, TypeScript, Tailwind CSS
- MongoDB with Mongoose
- JWT cookie admin session
- Zod validation

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env` from `.env.example`:

```bash
cp .env.example .env
```

3. Generate an admin password hash:

```bash
npm run hash-password
```

The site uses static default content until `MONGODB_URI` is added. On first MongoDB-backed load, the default portfolio content is seeded into the `PortfolioContent` collection.
The contact form sends email through EmailJS and also attempts to save the message to MongoDB through `/api/contact`.
Dashboard media uploads use Cloudinary through `/api/media/upload`; images and resume files uploaded there can be saved directly into portfolio content.

## Routes

- `/` public portfolio
- `/login` private admin login
- `/dashboard` admin overview
- `/dashboard/content` structured content and media manager
- `/api/contact` contact form endpoint
- `/api/media/upload` protected Cloudinary upload endpoint

## Commands

```bash
npm run dev
npm run lint
npm run build
npm run start
```
