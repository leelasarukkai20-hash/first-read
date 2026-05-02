# First Read

A small prototype exploring trust-aware AI assistance for grant review.

## Run locally

```bash
npm install
cp .env.local.example .env.local
# open .env.local and paste your Anthropic API key
npm run dev
```

Open http://localhost:3000

## Deploy to Vercel

1. Push this folder to a new GitHub repo.
2. Go to vercel.com → New Project → import the repo.
3. In the Vercel project settings, add an environment variable:
   - Name: `ANTHROPIC_API_KEY`
   - Value: your Anthropic API key
4. Deploy.

## What's in here

- `app/page.js` — the UI
- `app/api/review/route.js` — server route that calls the Claude API
- `app/prompt.js` — the system prompt, imported by both so what the user sees
  on the page is exactly what the model receives
