# SlideVault

A full-stack platform for hosting, authoring and sharing **HTML-based presentations**. Upload a ZIP of an existing HTML deck, or write slides directly in the browser, then share a public link. Built with the MERN stack and AWS S3 for file storage.

## Features

**For presenters**
- **In-browser authoring:** create decks from scratch, add, edit and delete HTML slides with a live code editor.
- **ZIP upload:** upload an existing HTML presentation as a ZIP; it is unpacked and stored in S3.
- **Thumbnails:** add a custom cover image per presentation.
- **Dashboard:** manage all your presentations, with view counters.
- **Auth:** register / login with JWT; only owners can edit or delete their decks.

**For viewers**
- **Public viewing:** open a shared link, no account needed.
- **Responsive:** works on desktop and mobile.

## Tech stack

| Layer | Tools |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS, Framer Motion, Lucide |
| Backend | Node.js, Express |
| Database | MongoDB (Mongoose) |
| Storage | AWS S3 (`@aws-sdk`), Multer + Unzipper for uploads |
| Auth | JWT |

## Run it locally

Prerequisites: Node.js 18+, a MongoDB instance (local or Atlas) and an S3 bucket with credentials that can read and write it.

```bash
git clone https://github.com/burhanuddin-123/slidevault.git
cd slidevault

cd backend && npm install
cd ../frontend && npm install
```

**`backend/.env`**
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=a_long_random_string
CORS_ORIGIN=http://localhost:5173
AWS_REGION=your_region
AWS_BUCKET_NAME=your_bucket
AWS_ACCESS_KEY_ID=your_key_id
AWS_SECRET_ACCESS_KEY=your_secret
```

**`frontend/.env`**
```env
VITE_API_URL=http://localhost:5000/api
```

Run the two services in separate terminals:

```bash
cd backend  && npm start      # API on :5000
cd frontend && npm run dev    # UI on http://localhost:5173
```

## Project layout

```
backend/    Express API: routes, Mongoose models, JWT middleware, S3 integration
frontend/   React app: pages, components, auth context, API client
```

## Notes

Originally built as a teaching project for sharing HTML slide decks. Never commit your `.env` files; they are git-ignored here.

## License

MIT, see [LICENSE](LICENSE).
