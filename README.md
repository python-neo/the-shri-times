# The Shri Times

The Shri Times is the unofficial student magazine of The Shri Ram Universal School, Hyderabad. Students write, edit, publish, and distribute the magazine.

## What’s in the magazine

- **Student writing:** articles, interviews, reviews, poems, comics, sports coverage, and other stories from students.
- **Editorial process:** stories move through writing, editing, publishing, and distribution.
- **Student team:** founders and Head Editors Trisha Sharma and Shriya Chakraborty, grade editors for VI, VII, and VIII, and a Sports Editor.
- **Editions:** issue covers and selected stories, including *Pages of Possibility* (Issue 10), *Ink, Intellect, and Independence* (Issue 8), and *Pages Under the Summer Sun* (Issue 1).
- **Contact information:** where to find the editors at school and how students can hand in an article.

## Site pages

- `public/index.html` — home page, navigation, and story idea button
- `public/about.html` — how a story becomes part of the magazine
- `public/team.html` — student editorial team
- `public/editions.html` — issue covers and featured stories
- `public/contact.html` — editor locations and contact details

The site uses plain HTML, CSS, and JavaScript. Shared styles and interactions are in `public/styles.css` and `public/site.js`.

## Preview and deploy

Open `public/index.html` in a browser or serve the `public` directory with a static file server.

The GitHub Actions workflow in `.github/workflows/deploy-pages.yml` publishes `public` when changes are pushed to `main`. To enable it, open the repository's **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. The existing `netlify.toml` also configures Netlify to publish `public` and resolve the short page routes.
