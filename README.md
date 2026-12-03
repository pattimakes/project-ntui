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

Deploy the contents of `build/` at the site root. Configure the host to
serve `index.html` for application routes such as `/docs/button` so that
direct links and page refreshes work. The preview command is for checking
the build locally.

## Checks

```sh
npm audit
npm run build
```

There is currently no automated test suite. Check the homepage, navigation,
SVG icons, component examples and mobile documentation selector when
updating dependencies.
