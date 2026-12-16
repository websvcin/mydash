---
title: Build a new app
---

# Build a new app

Start with nothing and end with a database, sign-in and dashboard. Admins see **Build an app from an idea** on **Your databases**. Nothing is created until you choose **Create** at the end.

## 1. Check

Three cards must be green:

| Card | If it isn't green |
|---|---|
| **You may build apps** | Ask for the MyDash admin role |
| **Room for a new database** | Your platform admin raises the limit |
| **MyDash may create your app's tables** | Your CrudApi key needs **Mint tokens**, and your workspace must allow "Data access + configuration" |

Each card shows who can fix it, with a message to copy. **AI credits** is optional.

## 2. Your idea, or your script

- **Describe it:** say what you want to keep track of, in up to 4,000 characters. Uses 1 AI credit in CrudApi. Each change you ask for uses 1 more.
- **I already have a MySQL script:** paste it or open a `.sql` file of up to 1 MB. Free.

Don't put private information in the description: it goes to the AI service your CrudApi uses.

## 3. Preview and script

See the menu, lists, forms and how tables link. Then check the script. Only these are allowed:

- `CREATE TABLE`
- `CREATE INDEX`
- `INSERT` into tables the script creates

Problems show on their line. If your script came from phpMyAdmin or mysqldump, **Tidy it for me** removes the extra lines; **Undo tidy** puts them back.

## 4. Create

MyDash creates the database, then the tables, then its sign-in app and your access. If a step fails, the finished ones stay and **Try again** continues from there. Nothing is made twice.

To create the tables, MyDash gets a key that works for this one database and ends after 10 minutes. It isn't stored.

## 5. Build the dashboard

Choose **Build the dashboard**. You hold Dashboard builder and Editor, so you can start adding records. Then [add people](../people/access.md).

Your draft is kept in this browser, so you can leave and come back.
