---
title: Docker
---

# Install with Docker

You need Docker on the server. Replace `1.0.134` with the version you chose from [Releases](https://github.com/websvcin/mydash/releases).

## Steps

1. **Start it.**

   ```bash
   docker run -d --name mydash --restart unless-stopped \
     -p 3000:3000 \
     -v mydash-data:/app/data \
     websvcin/mydash:1.0.134
   ```

   `-v mydash-data:/app/data` keeps MyDash's keys when the container is replaced. Don't leave it out. Run [one copy only](../reference/limits.md#one-copy-only).

2. **Get the setup code.**

   ```bash
   docker logs mydash
   ```

   Look for `Setup code: XXXX-XXXX-XXXX`.

3. **Put HTTPS in front.** On your own computer you can skip this and open `http://localhost:3000`. On a server, follow [Address and HTTPS](./https.md).

4. **Open your address**, enter the code and follow [First-run setup](../setup/first-run.md). When it asks for a restart:

   ```bash
   docker restart mydash
   ```

## With Docker Compose

Download [docker-compose.yml](https://github.com/websvcin/mydash/blob/main/docker-compose.yml), then:

```bash
MYDASH_TAG=1.0.134 docker compose up -d
```

## The same image on GHCR

`ghcr.io/websvcin/mydash:1.0.134`

## If LoginLink or CrudApi run on the same machine

Inside a container, `localhost` means the container itself. Use their public addresses. People's browsers need LoginLink's address too, so an internal Docker name won't do for it.
