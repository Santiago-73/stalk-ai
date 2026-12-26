# Stalk.ai

A web app for content creators. You pick a niche, add the channels and communities you want to follow, and it uses Gemini to sum up what's trending there.

Live at [stalk-ai.com](https://stalk-ai.com)

![Dashboard](public/screenshots/dashboard.png)

## What it does

- **Digests:** collects recent posts from your sources and turns them into one short summary. Paid plans get it by email every day.
- **Trends:** looks at recent YouTube videos in a niche. Once there's older data, it compares topics against it.
- **Channels:** tracks YouTube and Twitch channels over time.
- **Title analysis:** looks for patterns in titles and tags of videos that beat their channel's average. The app calls this thumbnail analysis, but it doesn't look at the images yet.
- **Chat:** ask questions about your niche (paid plans).

![Trends](public/screenshots/trends.png)

![Channels](public/screenshots/channels.png)

## Built with

Next.js 16, React 19, TypeScript, Tailwind CSS, Supabase, Gemini, Stripe and Resend. Hosted on Vercel, with cron jobs for snapshots, trends and emails.

## Running it locally

You need Node.js, your own Supabase project and your own API keys.

    npm install
    npm run dev

Put these in `.env.local`:

| Variable | Used for |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` | Supabase |
| `GOOGLE_GEMINI_API_KEY` | Gemini |
| `YOUTUBE_API_KEY` | YouTube |
| `TWITCH_CLIENT_ID`, `TWITCH_CLIENT_SECRET` | Twitch |
| `REDDIT_CLIENT_ID`, `REDDIT_CLIENT_SECRET` | Reddit |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRO_PRICE_ID`, `STRIPE_ULTRA_PRICE_ID` | Payments |
| `RESEND_API_KEY`, `RESEND_FROM_EMAIL` | Emails |
| `NEXT_PUBLIC_APP_URL`, `CRON_SECRET` | App URL and cron jobs |

The SQL files in `supabase/` don't create every table the app uses, so they aren't enough for a fresh database.
