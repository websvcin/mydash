---
title: Before you start
---

# Before you start

Have these ready. With them, installing takes a few minutes.

## 1. A running LoginLink

You need its address, such as `https://login.example.com`. No LoginLink yet? Follow the [LoginLink guide](https://websvcin.github.io/loginlink/).

To let MyDash **create** new organizations, also make a platform credential: LoginLink Admin → Platform Settings → Platform API Access, with **CreateTenants**. Without one, you can still connect organizations that already exist.

## 2. A running CrudApi

You need its address, such as `https://crudapi.example.com`, and a **platform developer key**. No CrudApi yet? Follow the [CrudApi guide](https://websvcin.github.io/crudapi/).

In CrudApi's admin console, open **Developer API**, create a **Platform Developer Key** and tick exactly these four:

- **Tenants:** create a workspace for each organization
- **Access model:** allow the roles a workspace may use
- **LoginLink:** link a workspace to its LoginLink organization
- **Support view:** create each workspace's own key

Leave everything else off. A permission can't be added to a key later. All keys are listed in [Keys and permissions](./reference/keys.md). CrudApi must use the **same LoginLink** as MyDash; setup checks this.

To build dashboards, CrudApi also needs a **public GitHub repository** for dashboard files, and an AI key if you want suggested names. Both are in CrudApi's Host Settings.

## 3. A web address with HTTPS

People need `https://`, for example `https://dash.example.com`. Plain `http://` works only on `localhost`. See [Address and HTTPS](./install/https.md).

## 4. Somewhere to run it

Docker, or any host with **Node.js 20 or newer**. MyDash uses about 200 MB of memory when quiet; allow 512 MB or more.
