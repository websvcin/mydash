# MyDash

**Turn your own database into a working business dashboard, without writing code.**

MyDash reads the shape of your database and gives you lists, forms, search, summaries, boards and calendars for it.
People sign in, and each one sees and changes only what their role allows.

📖 **[Documentation](https://websvcin.github.io/mydash/)** · 🚀 [Releases](https://github.com/websvcin/mydash/releases) · 🐳 [Docker Hub](https://hub.docker.com/r/websvcin/mydash) · 📦 [GHCR](https://github.com/orgs/websvcin/packages/container/package/mydash)

## What you get

- **A dashboard from your tables:** lists, search, filters, add and edit forms, summary, board and calendar views
- **Change the layout on screen:** rename, reorder and hide, save versions, go back to an older one
- **Access that holds:** roles for each database, row rules, and personas that decide which screens a person gets
- **Careful deletes:** see every record that would go before you confirm
- **New apps from a script:** paste a MySQL script and get a database, sign-in and dashboard

## What you need

MyDash works with two other products, which you run or already have access to:

- **[LoginLink](https://websvcin.github.io/loginlink/)** signs people in
- **[CrudApi](https://websvcin.github.io/crudapi/)** reads and writes your data

MyDash doesn't install them.

## Run it

```bash
docker run -d -p 3000:3000 -v mydash-data:/app/data --name mydash websvcin/mydash:<version>
docker logs mydash        # shows your one-time setup code
```

Pick the version from [Releases](https://github.com/websvcin/mydash/releases), then open `http://localhost:3000`.

Other hosts, step by step: [Render](https://websvcin.github.io/mydash/install/render) ·
[Plesk](https://websvcin.github.io/mydash/install/plesk) · [cPanel](https://websvcin.github.io/mydash/install/cpanel) ·
[Your own server](https://websvcin.github.io/mydash/install/own-server) · [Vercel](https://websvcin.github.io/mydash/install/vercel) ·
[Netlify](https://websvcin.github.io/mydash/install/netlify)

## Guides

| | |
|---|---|
| **Start** | [How it works](https://websvcin.github.io/mydash/how-it-works) · [Before you start](https://websvcin.github.io/mydash/before-you-start) · [First-run setup](https://websvcin.github.io/mydash/setup/first-run) |
| **Use it** | [Databases](https://websvcin.github.io/mydash/use/databases) · [Records](https://websvcin.github.io/mydash/use/records) · [Layout](https://websvcin.github.io/mydash/use/layout) · [Build a new app](https://websvcin.github.io/mydash/use/build-an-app) |
| **People** | [Organizations](https://websvcin.github.io/mydash/people/organizations) · [Access](https://websvcin.github.io/mydash/people/access) · [Row rules](https://websvcin.github.io/mydash/people/row-rules) · [Personas](https://websvcin.github.io/mydash/people/personas) |
| **Run it** | [Settings](https://websvcin.github.io/mydash/operate/settings) · [Backup](https://websvcin.github.io/mydash/operate/backup) · [Upgrade](https://websvcin.github.io/mydash/operate/upgrade) · [Troubleshooting](https://websvcin.github.io/mydash/operate/troubleshooting) |
| **Reference** | [Security](https://websvcin.github.io/mydash/reference/security) · [Keys](https://websvcin.github.io/mydash/reference/keys) · [Limits](https://websvcin.github.io/mydash/reference/limits) · [Questions](https://websvcin.github.io/mydash/faq) |

## Licence

Free to use, closed source. You may run it for your organization, commercially too. You may not resell, redistribute or copy
it. See [LICENSE](LICENSE). This repository holds the documentation and releases, not the source code.

## Contact

[sales@websvc.in](mailto:sales@websvc.in) · [+91 63638 58568](tel:+916363858568) · [websvc.in](https://websvc.in)
— serving the US, Europe, India and worldwide. Security reports: see [SECURITY.md](SECURITY.md).
