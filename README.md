# TinyTrends

A modern e-commerce storefront for children's clothing and accessories, built with Next.js and Supabase.

## Live Demo

🔗 **Live Website:** [Add your Vercel live link here]

## Screenshots

<!-- Add your screenshots here -->

![Home page](public/images/gitHub/home.png)

![Shop page](public/images/gitHub/shop.png)

![New arrivals page](public/images/gitHub/new-arrivals.png)

![About page](public/images/gitHub/about.png)

![Contact us page](public/images/gitHub/contact-us.png)

![Home hero](public/images/gitHub/home-hero.png)

![Carousel 1](public/images/gitHub/car-1.png)

![Carousel 2](public/images/gitHub/car-2.png)

![Category cards](public/images/gitHub/home-categoreis.png)

![Client comments](public/images/gitHub/home-comments.png)

## Features

- Modern, responsive storefront built with Next.js App Router
- Product listing with filtering, sorting, and category browsing
- New arrivals section with animated product cards
- Shopping cart with quantity management
- Google OAuth sign-in
- Supabase backend for product data
- GSAP-powered scroll and reveal animations
- Fully typed with TypeScript
- Contact form and store location map

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** CSS (custom, BEM-style)
- **Database:** Supabase
- **Data Fetching:** TanStack React Query
- **Animations:** GSAP + ScrollTrigger
- **Icons:** Lucide React
- **Auth:** Google OAuth
- **Deployment:** Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- npm / yarn / pnpm
- A Supabase project

### Installation

1. Clone the repository:

```bash
git ...
cd ...
```

### Supabase setup

1. Configure `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and `NEXT_PUBLIC_SITE_URL` in `.env.local`.
2. Run the pending SQL migrations in `supabase/migrations` in the Supabase SQL Editor to create the user-scoped `cart_items` table, its row-level security policies, and realtime updates.
3. Enable Google as an OAuth provider in Supabase and add `/auth/callback` to the project's allowed redirect URLs.

Guest cart items are kept in the browser until sign-in, then merged into the signed-in user's Supabase cart. Cart rows store product IDs and quantities; product details continue to come from the `products` table.
