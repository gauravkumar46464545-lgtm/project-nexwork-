# Nexwork
npm install && npm run dev  → http://localhost:3000
Routes: / · /times-of-today · /digital-marketing · /ai-automation
Replace images in public/images/ (politics-*.jpg, national-*.jpg, policy-1.jpg, rally-1.jpg, bulletin-*.jpg are placeholders, keep the same file names).

## Admin panel
- Open `/admin` (button "Admin Panel" is at the bottom of every page). Password: value of `ADMIN_PASSWORD` in `.env` (default 1111).
- Edit Site/Footer, Home, Breaking News, Articles (6 category pages fill from them), Bulletins, Digital Marketing, AI Automation, then **Save changes**.
- Fill `.env` (MongoDB + Cloudinary). On Vercel add the same names under Settings → Environment Variables. Never commit `.env`.
- Without `MONGODB_URI`, saves go to `.data/content.json` (local computer only).

## Admin panel
- Open `/admin` (an "Admin Panel" button is at the bottom of every page). Password = `ADMIN_PASSWORD` in `.env` (default 1111).
- Edit Site/Footer, Home, Breaking News, Articles (the 6 category pages fill from them), Bulletins, Digital Marketing, AI Automation, then **Save changes**.
- Fill `.env` (MongoDB + Cloudinary). On Vercel add the same names under Settings > Environment Variables. Never commit `.env`.
- Without `MONGODB_URI`, saves go to `.data/content.json` (your computer only).
