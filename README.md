# VIJAY A R — Personal Portfolio

A responsive, single-page portfolio built with semantic HTML, CSS, and vanilla JavaScript. It is a static site and can be hosted directly with GitHub Pages.

## Run locally

Open `index.html` in a browser, or run `python -m http.server 8000` from this folder and visit [http://localhost:8000](http://localhost:8000).

## Publish at `https://vijay43679.github.io`

1. Sign in to GitHub as `Vijay43679` and create a **public** repository named exactly `vijay43679.github.io`.
2. In this folder, open a terminal and run:

   ```bash
   git init
   git add .
   git commit -m "Publish portfolio"
   git branch -M main
   git remote add origin https://github.com/Vijay43679/vijay43679.github.io.git
   git push -u origin main
   ```

   If Git reports that a remote named `origin` already exists, use `git remote set-url origin https://github.com/Vijay43679/vijay43679.github.io.git` before pushing. If Git asks for your identity, configure `user.name` and `user.email` first. GitHub may prompt you to authenticate in a browser.
3. In the repository on GitHub, open **Settings → Pages**. Select **Deploy from a branch**, choose `main` and `/(root)`, then save. (If that option is unavailable or Pages is already active, verify the selected branch and folder.)
4. Wait for the Pages deployment to finish under the repository’s **Actions** tab. The site URL is [https://vijay43679.github.io](https://vijay43679.github.io).

## Before sharing

The GitHub profile links now point to `https://github.com/Vijay43679`. Replace the email and LinkedIn placeholders in `index.html`. The project links currently lead to the GitHub profile because individual repository URLs were not provided. The contact form validates in the browser but does not send messages. Replace the starter résumé in `assets/Vijay_AR_Resume.txt` with a reviewed version before publishing if needed.

## Features

- Responsive navigation, dark/light themes, reduced-motion support, scroll reveals, and an animated professional title.
- CSS-created project illustrations with no local image dependencies.
- Semantic landmarks, keyboard focus states, skip link, SEO metadata, and social link labels.

