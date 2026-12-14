# Ins100Gram

A learning project: a simplified Instagram-style feed built with React.
I'm building it layer by layer to practice React fundamentals before adding a backend.

## Features

- Feed of posts rendered from data (`map`, stable `key`)
- `Post` component with props
- Like counter per post (`useState`)
- Add a post through a controlled form (with basic input validation)
- Delete a post
- Posts loaded from a public API (`fetch` in `useEffect`) with loading and error states

## Tech stack

React, Vite, JavaScript

## Getting started

```bash
npm install
npm run dev
```

Then open the local address shown in the terminal (usually http://localhost:5173).

## Roadmap

- [x] Layer 1-5: feed, components, state, forms, API loading
- [ ] Routing (feed and profile pages)
- [ ] Styling and responsive layout
- [ ] TypeScript
- [ ] Backend: Node.js, Express, PostgreSQL (REST API)
- [ ] Authentication (JWT)
- [ ] Docker and deployment

## Notes

Posts are currently loaded from JSONPlaceholder and mapped to the app's own format.
Posts added through the form are stored in component state only, so they disappear on page reload.
This will be solved with a real backend.
