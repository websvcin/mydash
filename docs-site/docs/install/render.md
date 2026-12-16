---
title: Render
---

# Install on Render

Render runs the ready-made image. You don't need a Git repository.

## Steps

1. In the Render dashboard, choose **New → Web Service**, then **Existing image**.
2. Image URL: `docker.io/websvcin/mydash:1.0.134` (use the version you chose).
3. Choose a name and region. Pick a paid instance if people rely on it: free ones sleep when idle and have no disk.
4. Open **Advanced** and set:
   - **Health check path:** `/api/healthz/`
   - **Environment variable** `PORT` = `3000`
5. Add a **Disk** with mount path `/app/data`; 1 GB is plenty. It keeps MyDash's keys.
   No disk on your plan? See [Without a disk](#without-a-disk).
6. Choose **Deploy**. When it's live, open **Logs** and copy the `Setup code`.
7. Open your `https://….onrender.com` address and follow [First-run setup](../setup/first-run.md). When it asks for a restart, use **Manual Deploy → Restart service**.

To use your own address, add it under **Settings → Custom Domains** *before* setup step 4, which saves MyDash's public address.

## Without a disk

Keys can't be saved, so you enter them as environment variables. Follow [Enter settings by hand](../operate/settings.md#enter-settings-by-hand).

## If it says permission denied on /app/data

MyDash runs as a normal user, not as root. If the log says it can't write to its data folder, use the steps under [Without a disk](#without-a-disk).

## Upgrade

**Settings → Image URL**, change the version, deploy. The disk stays.
