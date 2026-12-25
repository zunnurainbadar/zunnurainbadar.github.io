# zunnurainbadar.github.io

My portfolio: **https://zunnurainbadar.github.io**

Senior Full Stack Engineer in Islamabad, working mostly with Node.js, NestJS, PostgreSQL, MongoDB, Kafka and React. The site covers my projects (Blended, AIO, Atrios, Falaya, Propdispatch and the IotaScale telecom products), the practices I work by (DDD, TDD, XP, railway-oriented workflows, design patterns), and how I build software with AI agents.

## Stack

Plain HTML, CSS and a little JavaScript. No framework and no build step, hosted on GitHub Pages.

```
index.html            all content
assets/css/site.css   styles
assets/js/site.js     skills tabs, mobile menu, contact form
assets/imgs/          photo and project screenshots
```

## Run locally

```sh
python3 -m http.server 8765
# open http://127.0.0.1:8765
```

## Notes

- Skills are defined in the `skills` object in `assets/js/site.js`. Logos come from [Simple Icons](https://simpleicons.org), and anything without a logo uses a line icon from the `icons` map in the same file.
- The contact form sends through EmailJS (`@emailjs/browser`, loaded from `assets/vendors/emailjs`).
- After changing CSS or JS, bump the `?v=` number on the `site.css` and `site.js` links in `index.html`, so browsers don't keep the old file.
