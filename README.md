# Physio Joy website

Next.js, Tailwind CSS, GSAP and Motion. Four pages: Home, About Us, Services, Contact and Booking.

    cd frontend
    npm install
    npm run dev      # http://localhost:3005
    npm run build && npm start

## Before going live
Everything the clinic must supply is in `lib/site.ts`. Missing facts appear on the site as dashed "add this" labels.
1. `phone` (digits with country code, e.g. `919876543210`). This turns on WhatsApp, the call link and the booking form. Until then the form tells visitors that online booking is not open.
2. `email`, `hours` and `social` links.
3. `stats`, `team`, `timeline`, `testimonials` and `story`. Use real information only, and get permission before publishing a patient's words or photos.
4. Set `showPlaceholders` to `false` to hide whatever is still missing.
5. Ask a physiotherapist to check the text in `lib/services.ts`, `lib/check.ts` and the questions in `app/contact/page.tsx`.

The booking form opens WhatsApp with the patient's message filled in. Nothing is stored on a server.

## Photos
Stock photos are in `photos/` and are listed in `lib/photos.ts`. To use a real clinic photo, replace a file and keep its name.
Most are by Nenad Stojkovic (Shixart1985) under CC BY 2.0, which requires the credit shown in the footer. Remove a credit only when its photo is gone.
If you replace `leg-raise.jpg`, also update the angle lines drawn over it (`<Measure>` in `app/page.tsx`), which are placed for that exact photo.

## Health check
Set `HEALTH_CHECK_URL` in `.env.local` (or in your host's environment settings) and restart. The server calls it at startup and then every minute; failures appear in the server log as `[health] failed`.
It needs a server that stays running (`npm start` on a VPS, Render, Railway and so on). On serverless hosts such as Vercel, use the host's cron jobs instead.
