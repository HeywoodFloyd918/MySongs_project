# My Songs — Frontend

SPA for **My Songs**, a music app: a song catalog with search, personal playlists, and listening through embedded YouTube / Spotify players.

Backend: [`MySongs_project_b`](https://github.com/HeywoodFloyd918/MySongs_project_b) (Express + Prisma + PostgreSQL).

**Live demo:** https://d2tcom6qw1gdl2.cloudfront.net (demo account `user@example.com` / `user12345`)
Hosted on AWS: the build sits in a private S3 bucket and is served through CloudFront, which also proxies `/api/*` to the backend. To redeploy: `bash deploy/deploy-frontend.sh`. The full setup is in [`DEPLOY.md`](https://github.com/HeywoodFloyd918/MySongs_project_b/blob/master/DEPLOY.md) of the backend repository.

## Features

- **Song catalog**: search by title, filter by artist (click an artist name), filters are stored in the URL
- **Listening**: YouTube or Spotify player docked at the bottom of the screen
- **Authentication**: sign up, log in, log out. The session survives a page reload
- **Playlists** (for logged-in users): create, rename, change color, delete; add and remove songs
- **Admin**: sees playlists of all users (labelled with the owner)
- Notifications for errors and successful actions, loading and empty states, animations

## Tech stack

- **React 19** + **TypeScript** + **Vite**
- **Redux Toolkit** (slices, `createAsyncThunk`, slice selectors)
- **React Router**
- **motion** (Framer Motion) for animations, **react-icons**
- CSS Modules

## How authentication works

- The access token is kept **in memory only** (not in `localStorage`), so XSS cannot steal it.
- The refresh token sits in an `httpOnly` cookie that the backend sets.
- On startup the app calls `POST /api/auth/refresh` to restore the session.
- `src/api/apiClient.ts` adds `Authorization: Bearer ...` to requests. On a `401` it refreshes the token once and repeats the request.
- Concurrent refreshes share one request. The backend rotates refresh tokens and treats reuse of an old token as theft.
- If the refresh fails, the user is logged out with a "session expired" message.

## Getting started

1. Start the backend (see its README). By default it runs on `http://localhost:3222`.
2. Then:

```bash
npm install
npm run dev        # http://localhost:5173
```

In dev mode Vite proxies every `/api/*` request to the backend (`vite.config.ts`). The frontend and the API end up on the same origin, so the refresh cookie works without extra CORS setup. To use another backend address, copy `.env.example` to `.env` and change `VITE_BACKEND_URL`.

Demo account: **user@example.com / user12345**. The admin account **admin@example.com / admin12345** works only in a local setup; the live demo uses a different admin password.

### Scripts

| Script            | Description |
|-------------------|-------------|
| `npm run dev`     | dev server |
| `npm run build`   | type check and production build |
| `npm run preview` | serve the production build (with the same `/api` proxy) |
| `npm run lint`    | ESLint |

## Structure

```
src/
├── api/apiClient.ts     # fetch wrapper: base URL, token, auto refresh, unified errors
├── app/                 # store, typed hooks, CSS variables
├── features/
│   ├── auth/            # authSlice, AuthForm, RequireAuth / GuestOnly guards
│   ├── songs/           # songsSlice, search, song card
│   ├── playlists/       # playlistsSlice, create form, playlist card
│   └── ui/              # uiSlice (popups, players, notifications), Header, players, Loader
├── models/              # Song, Playlist, User types
├── pages/               # Songs, Playlists, Login, Register, 404
└── utils/
```
