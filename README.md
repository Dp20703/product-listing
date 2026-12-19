# Mini Product Listing

A small full-stack app: a product listing with an add form, search and category filter.

**Stack:** Next.js (App Router, JavaScript), Tailwind CSS, PostgreSQL, Zustand.

## Database

PostgreSQL (tested locally with pgAdmin).

## How to run

1. Install Node.js (LTS) and PostgreSQL.
2. Clone the repository and open the folder:

   ```bash
   git clone https://github.com/YOUR_USERNAME/product-listing.git
   cd product-listing
   ```

3. Create a database named `product_listing`.
4. Run the script `db/schema.sql` against it (pgAdmin Query Tool or `psql`).
   It creates the `products` table and inserts 12 sample rows.
5. Copy `.env.example` to `.env.local` and set your Postgres password in `DATABASE_URL`.
6. Install and start:

   ```bash
   npm install
   npm run dev
   ```

7. Open http://localhost:3000

## API

- `GET /api/products` returns all products as JSON.
- `POST /api/products` adds a product and returns `201`. Returns `400` with a
  message if the name is missing, the category is missing, or the price is
  missing, not a number, or negative.
- `DELETE /api/products/:id` deletes a product. Returns `404` if it does not exist and `400` for an invalid id.

## Project structure

- `app/api/products/route.js`: API route (GET and POST)
- `app/page.js`: listing page (loading and error states)
- `components/`: `ProductForm`, `ProductList`, `Filters`
- `store/useFilterStore.js`: Zustand store (search text and selected category)
- `lib/db.js`: PostgreSQL connection pool
- `db/schema.sql`: table and sample data

## AI tools

I used Claude (an AI assistant) to help me learn Next.js, Zustand and PostgreSQL
and to draft parts of the code. I went through the code and can explain it.

## Not done

- The favourites list (second bonus store) is not implemented.

## What I would improve with more time

- Move search and category filtering to the API (SQL `WHERE`) and add pagination for large datasets.
- Add stricter validation with a schema library, plus a category list instead of free text.
- Add edit support.
- Add automated tests for the API validation.
