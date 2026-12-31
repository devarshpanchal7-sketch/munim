# Munim

A bookkeeper for small shops that you text. Live on Telegram, with WhatsApp next.

**Demo:** https://youtu.be/yiL3KEBet8Y
**Site:** https://munim-ten.vercel.app

## What it does
- `sold 20 samosa 200` saves a sale
- `spent 120 oil` saves an expense
- `today` replies with the day's sales, expenses and profit

## How it works
Telegram sends each message to a Next.js app on Vercel. The app reads the message, saves it in Supabase (PostgreSQL) and replies in the chat.

## What's next
- WhatsApp
- Weekly summaries
- Hindi and Gujarati

Built by Devarsh Panchal
