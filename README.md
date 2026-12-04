# Indian University Finder

Indian University Finder is a responsive web app built with HTML, CSS, and
vanilla JavaScript. It displays Indian universities from a public dataset
and lets users filter them by name and state.

## Live demo

[Open Indian University Finder](https://rajeshm100.github.io/SWYNEX-API-Integration/)

## Features

- Search universities by name, ignoring capitalization
- Filter universities by state or province.
- Find universities whose state is not listed.
- Combine name search and state filtering.
- View each university’s state or province when available
- Open university websites from result cards
- Loading, empty-result, and error states with a retry button
- Responsive layout and keyboard-accessible controls

## Tech stack

- HTML
- CSS
- Vanilla JavaScript

## Screenshot

![Indian University Finder showing university search results](screenshot.png)

## Run locally

1. Save `index.html`, `style.css`, and `script.js` in the same folder.
2. Open a terminal in that folder and run:

   ```bash
   python -m http.server 8000
If needed, use python3 instead of python. 
3. Open http://localhost:8000 in your browser.

Press Ctrl+C in the terminal to stop the server.

Data source
The app fetches the worldwide JSON directory from the University Domains List on GitHub, filters it for India, and searches the resulting records locally.

An internet connection is required. Directory inclusion does not confirm official recognition or accreditation.
