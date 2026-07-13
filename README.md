# Fattoura — split the bill

Scan a restaurant receipt, assign each item to whoever shared it, and Fattoura
works out who owes whom. Prices can be a mix of Lebanese lira and US dollars, and
the app converts everything to one currency for the math.

Built with [Next.js](https://nextjs.org). Receipt reading is powered by the
**Google Gemini API**.

## How it works

1. You take/upload a photo of a receipt.
2. The image is resized in your browser and sent to the app's server route
   (`app/api/scan/route.js`).
3. The server calls the Google Gemini API with a **secret** key to read the line
   items and total, then returns clean structured JSON.
4. You assign items to people, enter who paid what, and the app computes the
   settlement — all in your browser's memory. Nothing is saved.

## Getting started

Create a `.env.local` file in the project root with your Gemini API key:

```bash
GEMINI_API_KEY=your_key_here
```

`.env.local` is gitignored and the key is used **only** on the server — it is
never sent to the browser. Do not commit it.

Then run the dev server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Privacy

Receipt images are sent to Google's Gemini API for processing; there is no
backend database and nothing you enter is persisted. See [PRIVACY.md](./PRIVACY.md)
(also available in-app at `/privacy`) for the full policy.

## License & ownership

Created by **Alaa Fayyad**. All rights reserved.

This is proprietary software — see [LICENSE](./LICENSE). © 2026 Alaa Fayyad.
