# Date Invite Web App

Small Next.js gamification app for a playful date invitation.

## Features

- First page asks: "Will you date with me?"
- The `No` button runs away on hover, focus, touch, and click.
- The `Yes` button shows emoji interest, then moves to the next page.
- Time page asks for tomorrow between 4 PM and 10 PM in 2 hour slots.
- Food page asks for food preference such as sushi, coffee, pizza, pasta, dessert, or surprise.
- Final page thanks the user and sends the selected answers by email from the server.

## Local Development

```bash
npm install
cp .env.example .env
npm run dev
```

Open http://localhost:3000.

## Email Setup

Edit `.env`:

```bash
DATE_REQUEST_EMAIL=recipient@example.com
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=sender@example.com
SMTP_PASS=app-password
EMAIL_FROM="Date Invite <sender@example.com>"
```

For Gmail, create an app password and use it as `SMTP_PASS`.

## Docker Deploy

```bash
cp .env.example .env
docker compose up -d --build
```

The app runs on port `3000`.
