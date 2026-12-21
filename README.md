# A Little Birthday Surprise

A small, static birthday e-card featuring the included photo and video, plus a four-image road-trip gallery on the cover. It has no build step or external dependencies, and can be hosted on GitHub Pages or another static host.

## Preview

Open `index.html` directly, or serve this folder locally:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`. The offline app shell and photo are cached after the first visit; the video needs to be loaded once while online.
When updating the hosted app, increment `CACHE_NAME` in `sw.js` so visitors receive the new offline files.

## Personalise

Edit the birthday message, headings, and sign-off in `index.html`. The visual style and mobile layout are in `styles.css`.

## Host on GitHub Pages

Create a repository, add these files, and enable GitHub Pages for the branch and folder containing `index.html`. Share the resulting Pages URL. The app is designed to work from a project subpath as well as a root domain.

The included photo and video are personal media. Choose repository visibility intentionally before uploading them.
