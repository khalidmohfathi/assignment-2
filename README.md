# Posts Explorer — React Workshop

A small project for a three-hour frontend workshop. It includes a post list, title search, and a detail page. A tiny Express API serves the posts, so the app works without a third-party data service.

## Run

```bash
npm install
npm run dev
```

## Suggested three-hour session

1. 20 minutes: Tour the page and Tailwind layout.
2. 35 minutes: Explain state, `useEffect`, Axios, loading, and errors.
3. 30 minutes: Build routes with `Routes`, `Link`, and `useParams`.
4. 25 minutes: Build the detail page using the route ID.
5. 25 minutes: Add a controlled search input and `filter`.
6. 30 minutes: Build a regular post card and a featured card, then refactor them into one `PostCard` with `post` and `featured` props.
7. 15 minutes: Student exercise and questions.

## Second component exercise

The loading, error, and empty messages are currently written separately. Ask students to give them one consistent visual style, then extract a `StatusMessage` component with `message` and `tone` props. Keep this as an optional exercise so the main workshop stays small.

Key files: `src/App.tsx` defines the routes and page layout; `src/pages/` contains the two pages; `src/components/` contains the shared post card and footer; `src/api/posts.ts` contains the Axios requests; `src/types/post.ts` defines the post shape. The API routes live in `server/index.js`, with sample data in `server/posts.json`.

API routes:

- `GET /api/posts` returns all posts.
- `GET /api/posts/:id` returns one post or a 404 response.

Running `npm run dev` starts both Vite and the API. Vite forwards `/api` requests to the API on port 3001. Card images come from external Unsplash URLs, so images require internet; the post data works offline. Icons come from `lucide-react`.

The list page requests all posts and the detail page requests one post by ID. This makes it easy to demonstrate `useEffect`, route parameters, and loading states. Search runs locally after the list loads.
