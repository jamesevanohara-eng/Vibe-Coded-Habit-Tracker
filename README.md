# ASCEND

A cozy habit tracker, journal and challenge board with animal companions.

## Run locally
    python3 -m http.server
Open http://localhost:8000. Opening `index.html` directly works, but Lottie files will not load.

## Publish with GitHub Pages
Push these files, then choose Settings, Pages, Deploy from a branch, `main`, `/ (root)`.

## Structure
- `index.html`: markup
- `css/style.css`: layout and theme
- `css/motion.css`: animations
- `js/app.js`: core app
- `js/features.js`: habits, challenges, XP and charts
- `js/mascots.js`: Lottie loader
- `js/motion.js`: spotlight and ripple
- `assets/lottie/`: capybara animations (see its README)

Data is stored in your browser's localStorage. Nothing is sent to a server.

## Credits
Motion ideas inspired by https://codefronts.com/motion/. Lottie player: lottie-web.
