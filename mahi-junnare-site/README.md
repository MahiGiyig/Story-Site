# Mahi Junnare — personal website

A static website (plain HTML, CSS and JavaScript, no build step), ready to host free on GitHub Pages with a custom domain.

## Files

```
index.html          The whole site
404.html            "Page not found" page
css/style.css       All styles and animations
js/main.js          Keeps the looping animations in sync
images/             Photos and the favicon
.nojekyll           Tells GitHub Pages to serve the files as they are
README.md           This file
```

To preview locally, double-click `index.html`.

## Before you publish

Search `index.html` for these placeholders and fill them in or remove them:

- `[LINKEDIN / PORTFOLIO]` — replace the text, and replace `href="#"` on that link with the real URL.
- `[PHOTO: Sydney]`, `[PHOTO: Singapore]`, `[PHOTO: Orlando]`, `[PHOTO: Texas counties]`, `[PHOTO: Austin]` — travel boxes still waiting for photos.
- `og:image` in the `<head>` — once you know your domain, change `images/mahi-about.png` to the full address, e.g. `https://www.yourdomain.com/images/mahi-about.png`, so link previews show her photo.

The site will be public: anyone can see the email address, the photos (including other students in the group photos) and everything on the page.

## Step 1 — Put the files on GitHub

1. Sign in at https://github.com (create a free account if needed).
2. Click **New repository**. Name it, e.g. `mahi-junnare-site`. Choose **Public** (free GitHub Pages needs a public repository). Click **Create repository**.
3. Add the files, either way:
   - **In the browser:** on the new repository page click **uploading an existing file**, drag in everything inside this folder (index.html, 404.html, README.md, .nojekyll, and the css, js and images folders), then click **Commit changes**.
     - Mac hides files starting with a dot: press Cmd+Shift+. in Finder to see `.nojekyll`. The site still works without it.
   - **With git on the command line**, from inside this folder:
     ```bash
     git init
     git add .
     git commit -m "Mahi Junnare website"
     git branch -M main
     git remote add origin https://github.com/YOUR-USERNAME/mahi-junnare-site.git
     git push -u origin main
     ```

## Step 2 — Turn on GitHub Pages

1. In the repository, go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**, **Branch** to `main` and the folder to `/ (root)`. Click **Save**.
3. After a minute or two the site is live at `https://YOUR-USERNAME.github.io/mahi-junnare-site/`.

## Step 3 — Buy a domain

Buy one from any registrar (for example Cloudflare, Namecheap, Porkbun or Squarespace Domains), e.g. `mahijunnare.com`.

## Step 4 — Point the domain at GitHub

In your registrar's **DNS settings**, add these records (delete any existing parking A/CNAME records for `@` and `www` first):

| Type  | Host / Name | Value                     |
|-------|-------------|---------------------------|
| A     | @           | 185.199.108.153           |
| A     | @           | 185.199.109.153           |
| A     | @           | 185.199.110.153           |
| A     | @           | 185.199.111.153           |
| AAAA  | @           | 2606:50c0:8000::153       |
| AAAA  | @           | 2606:50c0:8001::153       |
| AAAA  | @           | 2606:50c0:8002::153       |
| AAAA  | @           | 2606:50c0:8003::153       |
| CNAME | www         | YOUR-USERNAME.github.io   |

(The AAAA records are optional; they add IPv6 support. If you use Cloudflare, set these records to **DNS only**, the grey cloud, until HTTPS is working.)

## Step 5 — Connect the domain in GitHub

1. Back in **Settings → Pages**, type `www.yourdomain.com` under **Custom domain** and click **Save**. GitHub adds a file named `CNAME` to the repository — leave it there.
2. Wait for the DNS check to pass (minutes, sometimes up to 24 hours).
3. Tick **Enforce HTTPS** once it becomes available.

Both `yourdomain.com` and `www.yourdomain.com` will then open the site.

**Recommended:** verify the domain in your account (profile picture → **Settings → Pages → Add a domain**) so no one else can use it with GitHub Pages.

## Updating the site later

Edit the files and commit them (in the browser: open a file, click the pencil icon, then **Commit changes**; or `git add . && git commit -m "Update" && git push`). The live site updates within a minute or two.
