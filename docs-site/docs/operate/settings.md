---
title: Settings
---

# Settings

Setup saves what MyDash needs in `data/mydash.env`. You can also give any value in your host's settings (environment variables). **The host's value always wins.** MyDash reads settings only when it starts.

| Setting | What it is | Default |
|---|---|---|
| `PORT` | Port to listen on | `3000` |
| `MYDASH_HOST` | Address to listen on. `127.0.0.1` allows only this machine | `0.0.0.0` |
| `MYDASH_DATA_DIR` | Folder for saved keys | `data` beside `app.js` |
| `MYDASH_SETUP_CODE` | Your own setup code, 8 or more letters or digits | made for you |
| `CRUDAPI_BASE_URL` | CrudApi's address | asked in setup |
| `NEXT_PUBLIC_LOGINLINK_BASE_URL` | LoginLink's address | asked in setup |
| `MYDASH_SECRET_KEY` | Protects saved secrets. **Never change or lose it** | made by setup |
| `MYDASH_SESSION_SIGNING_KEY` | Signs people's sign-in cookie. Changing it signs everyone out | made by setup |
| `MYDASH_CRUDADMIN_DEVELOPER_KEY` | CrudApi platform developer key | asked in setup |
| `MYDASH_CRUDAPI_TENANT`, `MYDASH_CRUDAPI_DB_KEY`, `MYDASH_CRUDAPI_API_KEY` | Where MyDash's own records are | saved by setup |
| `MYDASH_NOTIFY_URL` | An optional notification service. It receives each signed-in person's email address | off |
| `MYDASH_PERF_LOG` | `1` writes the time of every call to CrudApi and LoginLink to the log | off |

## Enter settings by hand

For hosts without a disk, such as Vercel, Netlify, or Render without one.

1. Make two keys. On any computer with Node.js, run this twice:

   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
   ```

2. In your host's settings, add:
   - `MYDASH_SECRET_KEY`: the first key
   - `MYDASH_SESSION_SIGNING_KEY`: the second key
   - `MYDASH_SETUP_CODE`: a code you choose, at least 8 letters or digits
   - `CRUDAPI_BASE_URL` and `NEXT_PUBLIC_LOGINLINK_BASE_URL`: your addresses
   - `MYDASH_CRUDADMIN_DEVELOPER_KEY`: your CrudApi platform developer key
3. Restart or deploy again, open MyDash and go through setup.
4. At the end of step 3, MyDash shows three more values it can't save itself: `MYDASH_CRUDAPI_TENANT`, `MYDASH_CRUDAPI_DB_KEY` and `MYDASH_CRUDAPI_API_KEY`. Add them, then restart or deploy again.

Keep a private copy of `MYDASH_SECRET_KEY`.
