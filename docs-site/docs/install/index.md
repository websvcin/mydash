---
title: Choose where to run it
---

# Choose where to run it

| Where | Good when | What you download | Status |
|---|---|---|---|
| [Docker](./docker.md) | You have a server or VPS. **The easiest choice.** | Image | Supported |
| [Render](./render.md) | You want a managed host without a server | Image | Supported |
| [Plesk](./plesk.md) | Your hosting has Plesk with Node.js | ZIP | Supported |
| [cPanel](./cpanel.md) | Your hosting has "Setup Node.js App" | ZIP | Supported |
| [Your own server](./own-server.md) | Linux or Windows, without Docker | ZIP | Supported |
| [Vercel](./vercel.md) | You already use Vercel | Vercel ZIP | Trial |
| [Netlify](./netlify.md) | You already use Netlify | Netlify ZIP | Trial |

**Trial** means it may work but hasn't been proven with every feature. Vercel and Netlify run many short-lived copies of an app and have no disk, so you enter all keys by hand, and people may be [signed out without warning](../reference/limits.md#one-copy-only). For daily business use, choose a supported one.

Every download is on the [Releases page](https://github.com/websvcin/mydash/releases). The "Source code" files GitHub adds there hold only this documentation.

## Check your download

Each ZIP for servers has a `.sha256` file. Put both in one folder and run:

```bash
sha256sum -c mydash-v1.0.134.zip.sha256
```
