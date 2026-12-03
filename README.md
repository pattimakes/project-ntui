# Near There UI

A Dinosaur Jr. showcase website and reusable React component library,
designed and developed by Gabrielle Oliffe for CLD300 Assessment 3.
The component documentation is available at `/docs/overview`.

## Development

Use Node.js 24 LTS (see `.nvmrc`); Node.js 22.12 or newer is required.

```sh
npm ci
npm start
```

Vite prints the local development URL. React components use `.jsx` files.
Import an SVG with `?react` to render it as a component, or without the
suffix to use its URL as an image source.

## Production

```sh
npm run build
npm run preview
```

Deploy the contents of `build/`. The build generates an HTML entry for each
documentation route, so direct links and page refreshes work on static
hosts. The preview command is for checking the build locally.

### GitHub Pages

The [deployment workflow](.github/workflows/deploy-pages.yml) builds and
publishes the site on pushes to `main`. It can also be run manually from
the **Actions** tab using **Deploy to GitHub Pages → Run workflow** on
`main`.

To publish for the first time:

1. Create an empty repository on GitHub. Use a public repository unless
   your GitHub plan supports Pages for private repositories.
2. Connect this local repository to it, replacing `OWNER` and `REPOSITORY`:

   ```sh
   git remote add origin https://github.com/OWNER/REPOSITORY.git
   ```

3. Commit this configuration and push `main`:

   ```sh
   git push -u origin main
   ```

4. In the GitHub repository, open **Settings → Pages** and set
   **Build and deployment → Source** to **GitHub Actions**.
5. Open **Actions → Deploy to GitHub Pages** and run the workflow on
   `main`. If the initial push failed before Pages was enabled, re-run
   that workflow. The deployment summary links to the published website.

The workflow gets the base path from GitHub Pages automatically. Project
sites use `https://OWNER.github.io/REPOSITORY/`; account sites and custom
domains use their configured site root. Assets and React Router use the
same base path. If the Pages URL changes, run the workflow again.

To check a project site's base path locally:

```sh
npm run build -- --base /project-ntui/
npm run preview -- --base /project-ntui/
```

Open `http://localhost:4173/project-ntui/`, or use the port printed by Vite.
Documentation links such as `/project-ntui/docs/button/` also work. Static
hosts may add a trailing slash to documentation URLs.

The route list in [`src/docsPages.mjs`](src/docsPages.mjs) is shared by the
router and static build. When adding a documentation page, add it to this
list and register its component in [`src/Router.jsx`](src/Router.jsx).

## Checks

```sh
npm audit
npm run build
```

There is currently no automated test suite. Check the homepage, navigation,
SVG icons, component examples and mobile documentation selector when
updating dependencies.
