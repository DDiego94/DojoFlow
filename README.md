# DojoFlow

DojoFlow is an installable, offline-capable web app for managing a martial arts academy. Its data is stored in the browser on the current device; it is not synchronized or backed up online.

## Run locally

Serve this folder over HTTP, then open the local address in a browser. The service worker and install prompt require HTTPS in production (localhost is allowed for development).

## Publish with GitHub Pages

The public site is served from the `gh-pages` branch at [https://ddiego94.github.io/DojoFlow/](https://ddiego94.github.io/DojoFlow/). The `main` branch holds the application source. To publish changes, copy the static app files to the root of `gh-pages` and push that branch. Do not include `.venv`.

## Install on a phone

- **Open DojoFlow:** [https://ddiego94.github.io/DojoFlow/](https://ddiego94.github.io/DojoFlow/)
- **Android:** open the HTTPS URL in Chrome and choose **Install app** or **Add to Home screen**.
- **iPhone:** open the HTTPS URL in Safari, tap **Share**, then **Add to Home Screen**.

After the first successful load, the app shell is cached for offline use. Academy records remain in that browser's local storage. Clearing browser data removes them; using the app on another device starts with separate data.
