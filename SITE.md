# georgerappel.dev

Minimal personal website built with plain HTML, CSS, JavaScript, and [Pico CSS v2](https://picocss.com/) (Slate theme), hosted on GitHub Pages.

## Local Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Adding Portfolio Items

1. Add a square image (e.g., `600x600` `.png`, `.jpg`, or `.webp`) to `assets/projects/`.
2. Add an entry to `PROJECTS` in `script.js`:

```js
const PROJECTS = [
  {
    title: "example.com",
    description: "Short description of the project.",
    image: "assets/projects/my-project.jpg",
    url: "https://example.com",
  },
];
```

The **Projects** grid automatically appears once `PROJECTS` has at least one item.

## Custom Domain DNS (GitHub Pages)

Configure these DNS records at your domain registrar for `georgerappel.dev`:

| Type  | Host / Name | Value                     |
| ----- | ----------- | ------------------------- |
| A     | `@`         | `185.199.108.153`         |
| A     | `@`         | `185.199.109.153`         |
| A     | `@`         | `185.199.110.153`         |
| A     | `@`         | `185.199.111.153`         |
| CNAME | `www`       | `georgerappel.github.io`  |
