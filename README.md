# Bengaluru Waste Map

A static frontend web app built with HTML, CSS, and JavaScript using Leaflet-style local mapping assets for Bengaluru.

## Features

- Full-screen Bengaluru map
- Major Bengaluru area markers with trivia
- User geolocation with "You are here"
- Waste reporting form with image upload
- Local storage for saved reports
- Interactive assistant panel for guidance and navigation

## Run locally

Open `index.html` in a browser.

## Deploy to GitHub Pages

1. Create a new GitHub repository.
2. Upload all files from this folder to the repository.
3. Go to `Settings` -> `Pages`.
4. Under `Build and deployment`, set `Source` to `GitHub Actions`.
5. Push to the `main` branch.
6. GitHub will deploy the site automatically using the included workflow.

## Notes

- This is a fully static app with no backend.
- User-submitted reports are stored in browser `localStorage`, so they stay local to each user's browser.
