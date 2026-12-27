# Blog API

![Express](https://img.shields.io/badge/Express-16324f?style=flat) ![MongoDB](https://img.shields.io/badge/MongoDB-126e65?style=flat) ![Multer](https://img.shields.io/badge/Multer-455a79?style=flat)

Publish Markdown posts with image attachments and search by title or genre.

## Getting started

Set `BLOGDB_CONNECTION_URL` in a local `.env` file. Use `GET /blogs?page=1&limit=5` to list posts and `POST /blog/add` for multipart fields `title`, `description`, `genre`, `markdown` and up to five `images` (JPEG, PNG or WebP, 5 MB each). The server listens on port 4040. Restrict access before deployment as writes are unauthenticated.

Use Node.js 24 and Bun.

```sh
bun install --frozen-lockfile
bun run start
```

Run the HTTP regression test with `bun run test`.
