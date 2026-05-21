# Webtasks

A small Laravel backend with a Vite + React frontend for managing products.

## Contents
- `app/` — Laravel app
- `database/` — migrations & seeders
- `frontend/` — React (Vite) frontend

## Prerequisites
- PHP >= 8.1
- Composer
- Node.js & npm (or pnpm)
- SQLite, MySQL, or other supported DB

## Backend (Laravel)

1. Install PHP dependencies:

   composer install

2. Copy environment and generate app key:

   cp .env.example .env
   php artisan key:generate

3. Configure database in `.env` and run migrations + seeders:

   php artisan migrate --seed

4. Serve the backend locally:

   php artisan serve

## Frontend (React + Vite)

1. Change to the frontend folder and install dependencies:

   cd frontend
   npm install

2. Run dev server:

   npm run dev

3. Build for production:

   npm run build

Open the dev frontend (usually http://localhost:5173) and the Laravel backend (http://127.0.0.1:8000).

## Tests

Run backend tests:

   vendor/bin/phpunit

## License

Choose a license for this project (e.g. MIT) and add a `LICENSE` file.

## Contact

Add author/contact details here.
