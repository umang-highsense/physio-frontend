# Joy Advance Physio & Weightloss Centre website

Next.js site with four pages: Home, Physiotherapy, Weight loss, Contact.

    cd frontend
    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

## Before going live
1. Open `lib/site.ts` and set `phone` (digits with country code, e.g. `919876543210`). This turns on the call and WhatsApp buttons and the booking form.
2. Add opening `hours` in the same file.
3. Check the treatments in `lib/conditions.ts` against what the clinic offers.

The booking form opens WhatsApp with the patient's message filled in. Nothing is stored on a server.

## Photos
Stock photos are in `photos/` and are listed in `lib/photos.ts`. To use a real clinic photo, replace a file and keep its name.
Most are by Nenad Stojkovic (Shixart1985) under CC BY 2.0, which requires the credit shown in the footer. Remove a credit only when its photo is gone.
If you replace `leg-raise.jpg` or `floor-stretch.jpg`, also update the angle lines drawn over them (`<Measure>`), which are placed for those exact photos.

## Health check
Set `HEALTH_CHECK_URL` in `.env.local` (or in your host's environment settings) and restart. The server calls it at startup and then every minute; failures appear in the server log as `[health] failed`.
It needs a server that stays running (`npm start` on a VPS, Render, Railway and so on). On serverless hosts such as Vercel, use the host's cron jobs instead.
