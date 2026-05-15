# samueltwagner.github.io

Personal portfolio site for Sam Wagner, published via GitHub Pages.

## Structure

```
index.html              Landing page (about, projects, resume)
styles.css              Site styles
scripts.js              Sticky nav, mobile menu, smooth scroll
resume.pdf              Downloadable resume
images/                 Photos, project GIFs, social icons
portfolio/
  TodoListProject/      Vanilla-JS to-do list demo
  PlatatapProject/      Paper.js + Web Audio sound game
```

## Local preview

The site is plain static HTML/CSS/JS. To preview locally:

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

## Dependencies

No build step and no npm packages. The only third-party script is
[Paper.js](http://paperjs.org/) v0.11.3, vendored as
`portfolio/PlatatapProject/paper-full.js`. Fonts are loaded from
Google Fonts.
