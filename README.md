# Saskar Khadka’s Portfolio

A personal CV and portfolio built with Next.js and served as a static site. [Visit the portfolio](https://saskarkhadka.com.np/).

## Run locally

The portfolio reads its content from `data/cv.json`.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Update and deploy

Edit `data/cv.json` to update the CV, then run `npm run build`. Deploy the contents of `out/` to the Nginx document root.
