---
title: cPanel
---

# Install on cPanel

Your hosting needs **Setup Node.js App** with Node 20 or newer. If you can't see it in cPanel, ask your hosting company.

## Steps

1. **Make a subdomain**, such as `dash.example.com`, under **Domains**. Check that it has HTTPS (**SSL/TLS Status**).
2. **Upload.** Download `mydash-v….zip` from [Releases](https://github.com/websvcin/mydash/releases). In **File Manager**, make a folder `mydash` in your home folder, **not in `public_html`**, upload the ZIP there and choose **Extract**. You should see `app.js` and a folder named `app`.
3. Open **Setup Node.js App → Create Application** and set:
   - **Node.js version:** 20 or newer
   - **Application mode:** Production
   - **Application root:** `mydash`
   - **Application URL:** your subdomain
   - **Application startup file:** `app.js`
4. Choose **Create**. Don't run **NPM Install**: everything is included.
5. **Get the setup code.** Open your address once, then look in File Manager at `mydash/data/setup-code.txt`.
6. Enter it and follow [First-run setup](../setup/first-run.md). When it asks for a restart, choose **Restart** on the Setup Node.js App page.

:::warning Keep data private
`mydash/data` holds MyDash's keys. Keep `mydash` outside `public_html`, and check that `https://your-address/data/mydash.env` does **not** show a file.
:::

## If the page doesn't open

- **Startup file not found:** the application root must be the folder that holds `app.js`.
- **It stops now and then:** shared hosting limits memory. MyDash needs about 512 MB; ask your host what your plan allows.
- More in [Troubleshooting](../operate/troubleshooting.md).
