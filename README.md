# Miraya Events website

Company website for Miraya Events Private Limited, Bengaluru.
Built with React 18, Vite 5, three.js (3D background), Lenis (smooth scroll) and Framer Motion (scroll animations).

## Quick deploy to Hostinger (no coding)

`release/mirayaevents-com-upload.zip` is the finished website.
In hPanel: **Websites → mirayaevents.com → File Manager → public_html**, upload the zip, right-click → **Extract** into public_html, delete the zip.
Then open https://mirayaevents.com.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build

```bash
npm run build      # outputs the finished site to dist/
npm run preview    # check the build at http://localhost:4173
```

`dist/` is a plain static site (HTML, JS, CSS, images). It can be hosted anywhere.

## Deploy option 1: GitHub Pages (free, automatic)

1. Push this folder to the `main` branch of the repository.
2. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` builds and publishes the site automatically
   (workflow: `.github/workflows/deploy.yml`).
4. Site address: `https://<username>.github.io/zjrme/`.
   For your own domain (e.g. `www.mirayaevents.com`): **Settings → Pages → Custom domain**,
   then add a CNAME record at your domain registrar pointing to `<username>.github.io`.

## Deploy option 2: your own VPS (Nginx)

On the server (Ubuntu):

```bash
sudo apt update && sudo apt install -y nginx certbot python3-certbot-nginx
sudo mkdir -p /var/www/miraya
```

From your computer, upload the build:

```bash
npm run build
scp -r dist/* user@YOUR_SERVER_IP:/var/www/miraya/
```

Nginx site config `/etc/nginx/sites-available/miraya`:

```nginx
server {
    listen 80;
    server_name mirayaevents.com www.mirayaevents.com;
    root /var/www/miraya;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    gzip on;
    gzip_types text/css application/javascript image/svg+xml;
}
```

```bash
sudo ln -s /etc/nginx/sites-available/miraya /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d mirayaevents.com -d www.mirayaevents.com   # free HTTPS
```

Point the domain's **A record** to the server's IP address before running certbot.

## Deploy option 3: Vercel or Netlify

Import the GitHub repository. Build command: `npm run build`. Output folder: `dist`.

## Where to edit content

| What | File |
|---|---|
| Contact details, address, Google Maps link | `src/data.js` → `CONTACT` |
| Services, themed décor, industries, stats | `src/data.js`, `src/Extra.jsx` |
| Page sections and headings | `src/App.jsx` |
| Venue planner | `src/Venue.jsx` |
| Chat assistant answers | `src/Assistant.jsx` |
| Client portal (demo) | `src/Portal.jsx` |
| Colours and layout | `src/styles.css` (theme overrides at the end of the file) |
| Logo, photos, QR code | `public/` |

## Notes before going live

- **Client portal** is a front-end demo (demo@mirayaevents.com / demo2027). Real client logins need a small backend and database.
- **Chat assistant** uses fixed answers and hands off to WhatsApp (+91 98459 40022). A true AI assistant needs a server-side API key.
- **"Honoured to have served" panel** is on hold and not shown on the site.
- **Logo:** option 5 (Josefin Sans). Files: `public/logo.png`, `public/logo-hd.png`, `public/favicon.png`.
- `public/.htaccess` forces HTTPS and sets caching on Apache hosting such as Hostinger.
