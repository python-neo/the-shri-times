# The Shri Times

The Shri Times is the unofficial student magazine of The Shri Ram Universal School, Hyderabad. Students write, edit, publish, and distribute the magazine.

## What's in the magazine

The editions include student articles, interviews, reviews, poems, comics, sports coverage, and artwork. The gallery shows each edition's cover and the main stories listed on it.

The editions currently shown, newest first, are:

- **Issue 10, November 2026:** *Pages of Possibility*
- **Issue 9, October 2026:** *Echoes of Shakti*
- **Issue 8, August 2026:** *Ink, Intellect, and Independence*
- **Issue 7, July 2026:** *Ink, Leaves & Checkmates*
- **Issue 1, June 2026:** *Pages Under the Summer Sun*
- **Issue 5, January–February 2026:** *At the Edge of a New Beginning*
- **Issue 4, December 2025:** *Snowflakes & Stories*
- **Issue 3, November 2025:** *Celebrating Childhood*
- **October 2025:** *Victory, Travel and Traditions*
- **August 2025:** *Proud to Be an Indian*

## Site pages

- `public/index.html` — home page, navigation, and story idea button
- `public/about.html` — how a story becomes part of the magazine
- `public/team.html` — student editorial team
- `public/editions.html` — edition covers and cover-listed articles
- `public/contact.html` — editor locations and how to submit an article

The site uses plain HTML, CSS, and JavaScript. Shared styles and interactions are in `public/styles.css` and `public/site.js`.

## Preview and deploy

Open `public/index.html` in a browser or serve the `public` directory with a static file server.

The GitHub Actions workflow in `.github/workflows/deploy-pages.yml` publishes `public` whenever changes are pushed to `main`. To enable it, open the repository's **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. Netlify can publish the same `public` directory.
