---
title: Netlify (trial)
---

# Install on Netlify

:::caution Trial
Not proven with every feature. Netlify has no disk and runs several copies of MyDash at once, so you enter all keys by hand and long jobs, such as building a dashboard, may be cut short. People may also be [signed out without warning](../reference/limits.md#one-copy-only). [Docker](./docker.md) or [Render](./render.md) are better for daily use.
:::

You need a Netlify account and Node.js on your computer.

## Steps

1. Download `mydash-netlify-v….zip` from [Releases](https://github.com/websvcin/mydash/releases). If a release has none, it isn't available for that version.
2. Unzip it into an empty folder. It holds a folder named `.netlify`, which your computer may hide.
3. In a terminal in that folder, sign in and make a site:

   ```bash
   npx netlify-cli login
   npx netlify-cli sites:create
   ```

4. In Netlify, open the site → **Environment variables** and follow [Enter settings by hand](../operate/settings.md#enter-settings-by-hand).
5. Send it:

   ```bash
   npx netlify-cli deploy --prod --no-build --dir .netlify/static --functions .netlify/functions
   ```

6. Open the address and follow [First-run setup](../setup/first-run.md). Where it asks for a restart, run the command in step 5 again.
