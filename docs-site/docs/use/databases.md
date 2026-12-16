---
title: Databases and dashboards
---

# Databases and dashboards

Each organization has its own address, `https://your-mydash/acme`. After signing in, **Your databases** shows the ones you may open.

## Add a database

You need to be an Owner or Admin in LoginLink, or a **MyDash admin**. Choose **Add a database**, then one of:

| Choice | When |
|---|---|
| **Already in this workspace** | It's in CrudApi but not in MyDash yet. Also shown on the home page under **Waiting in CrudApi** |
| **Create one for me** | You want a new, empty one. Your CrudApi must be [set up to create databases](https://websvcin.github.io/crudapi/features/managed-databases.html). If it says **Request a database**, your platform admin approves it first |
| **Connect one I have** | You know its host, name, user and password, or connection string. CrudApi tests it before saving |

Before anything happens, MyDash lists every step:

- CrudApi lets sign-in reach the database
- LoginLink gets a new app, "MyDash · your database", with its own roles and personas
- CrudApi opens the database only to that app
- you get the **Dashboard builder** role and the **Everyone** persona

Agree, and watch each step finish. If one fails, MyDash undoes what it can and shows what happened. Nothing in your database changes.

:::note You can't see records yet
Dashboard builder sees table and column names, not records. Give yourself a data role, such as Reader or Editor, under [Access](../people/access.md).
:::

## Build its dashboard

Choose **Generate dashboard**. It usually takes under a minute. If CrudApi already has a dashboard file for this database, you choose: use it, or generate a new one.

## Where the dashboard file is kept

CrudApi saves it in the GitHub repository set up in CrudApi. MyDash reads it without signing in, so **that repository must be public**.

:::warning What others can see
The file holds table names, column names and labels, never records. If those names are sensitive, think about this before you build a dashboard.
:::

## When your tables change

Choose **Generate again** on the database's card. New tables and columns appear.

It replaces the dashboard for everyone. Names, order and hiding that you set yourself are kept, but anything you never touched may come out different. To go back, use [Edit layout → Versions](./layout.md#versions).

## Remove a database

Choose **×** on its card. MyDash first lists what goes and who loses access.

| Goes | Stays |
|---|---|
| Its LoginLink app and the roles in it | The database and all its data |
| MyDash's record of it | Its dashboard file |
| Open sign-ins to it | Everyone's LoginLink account |

You can add it again later, but must give people their roles again.

A card marked **Removed in CrudApi** means someone deleted the database there.
