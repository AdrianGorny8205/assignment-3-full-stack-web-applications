# IMR Movies - Assignment 3: Full-Stack Web Applications

Movie database portal for the Internet Movies Rental Company, built with Next.js and Supabase.

- **Visitors** can view the movie list (title, actors, year).
- **The admin** logs in and can add, edit and remove movies.
- Form data is validated (`lib/validateMovie.ts`) before it is saved, and the database only lets a logged-in user change movies.

## Setup

1. Create a project at supabase.com (free plan is fine).
2. In **SQL Editor**, paste and run `supabase/schema.sql`.
3. In **Authentication > Users > Add user**, create the admin account (tick "Auto Confirm User").
4. Copy `.env.example` to `.env.local` and fill in the values from **Project Settings > API**.
5. Run `npm install`, then `npm run dev`.
6. Click **Admin Login** and sign in with the account from step 3.

## Deploying

Import the GitHub repo in Vercel, add the two environment variables from `.env.local`, and deploy.

## Project structure

```
app/            home page, login page, root layout
components/     Navbar, Footer, MoviePage, MovieCard
lib/            Supabase client, useAuth hook, validation rules
supabase/       schema.sql (movies table, security rules, sample data)
```

## Team

[Group member names and student IDs]
