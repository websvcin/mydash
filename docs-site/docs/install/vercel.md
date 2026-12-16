---
title: Vercel (trial)
---

# Install on Vercel

:::caution Trial
Not proven with every feature. Vercel has no disk and runs several copies of MyDash at once, so you enter all keys by hand and long jobs, such as building a dashboard, may be cut short. People may also be [signed out without warning](../reference/limits.md#one-copy-only). [Docker](./docker.md) or [Render](./render.md) are better for daily use.
:::

You need a Vercel account and Node.js on your computer. The release is already built, so Vercel gets only the finished files.

## Steps

1. Download `mydash-vercel-v….zip` from [Releases](https://github.com/websvcin/mydash/releases). If a release has none, it isn't available for that version.
2. Unzip it into an empty folder. It holds a folder named `.vercel`, which your computer may hide.
3. In a terminal in that folder, sign in and link a new project:

   ```bash
   npx vercel login
   npx vercel link
   ```

4. In the Vercel dashboard, open the project → **Settings → Environment Variables** and follow [Enter settings by hand](../operate/settings.md#enter-settings-by-hand).
5. Send it:

   ```bash
   npx vercel deploy --prebuilt --prod
   ```

6. Open the address and follow [First-run setup](../setup/first-run.md). Where it asks for a restart, run the command in step 5 again: new settings reach only a new deployment.

## Upgrade

Unzip the new release into a new folder, link it to the same project, and repeat step 5.
