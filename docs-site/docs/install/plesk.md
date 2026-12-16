---
title: Plesk
---

# Install on Plesk

You need the **Node.js** extension with Node 20 or newer, and a domain or subdomain, such as `dash.example.com`.

## Steps

1. **Turn on HTTPS.** Domain → **SSL/TLS Certificates** → install the free Let's Encrypt certificate.
2. **Upload.** Download `mydash-v….zip` from [Releases](https://github.com/websvcin/mydash/releases). In **Files**, make a folder `mydash` next to `httpdocs`, **not inside it**, upload the ZIP there and choose **Extract Files**. You should see `app.js` and a folder named `app`.
3. **Make an empty folder** `public` inside `mydash`.
4. **Turn on Node.js.** Domain → **Node.js**, then set:
   - **Node.js version:** 20 or newer
   - **Application mode:** production
   - **Application root:** `/mydash`
   - **Document root:** `/mydash/public`
   - **Application startup file:** `app.js`
5. Choose **Enable Node.js**. Don't run **NPM install**: everything is included.
6. **Get the setup code.** Open your address once, then look in **Files** at `mydash/data/setup-code.txt`.
7. Enter it and follow [First-run setup](../setup/first-run.md). When it asks for a restart, choose **Restart App** on the Node.js page.

:::warning Keep data private
The document root must be `/mydash/public`, never `/mydash`. `mydash/data` holds MyDash's keys. Check that `https://your-address/data/mydash.env` does **not** show a file.
:::

## If the page doesn't open

- **Passenger or application error:** check the Node.js version and that the startup file is `app.js`.
- **Plesk on Windows:** the same steps. The site's application pool user needs permission to write in `mydash/data`.
- More in [Troubleshooting](../operate/troubleshooting.md).
