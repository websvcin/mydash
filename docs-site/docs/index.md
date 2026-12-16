---
title: What MyDash is
slug: /
---

# What MyDash is

MyDash turns a company's own database into a business dashboard: lists, search, forms, summaries, boards and calendars, made from the tables you already have. You don't write code, and your data stays in your database.

## How it fits together

| Product | What it does |
|---|---|
| **MyDash** | The screens people use |
| [LoginLink](https://websvcin.github.io/loginlink/) | Signs people in, and knows who holds which role |
| [CrudApi](https://websvcin.github.io/crudapi/) | Reads and writes your databases, and checks every request against the person's role |

MyDash needs a running LoginLink and CrudApi. They can be on the same server or anywhere MyDash can reach. MyDash doesn't install them.

![A browser talks to MyDash. MyDash uses LoginLink to sign people in, and CrudApi to reach your databases.](/img/how-it-fits.svg)

Every read and every change goes to CrudApi **as the person who is signed in**. MyDash can't show someone data their role doesn't allow, even by mistake, because CrudApi refuses it.

## What you can do

- **See your data:** [home page](./use/home.md) with counts, charts, board and calendar; [lists and records](./use/records.md) with search and filters
- **Change it:** [add and edit](./use/forms.md), [upload a file](./use/upload.md), [delete safely](./use/deleting.md)
- **Make it yours:** [change the layout](./use/layout.md) on screen, with versions
- **Control access:** [roles](./people/access.md), [row rules](./people/row-rules.md) and [personas](./people/personas.md)
- **Start something new:** [build an app](./use/build-an-app.md) from an idea or a script

## Start here

1. [Check what you need](./before-you-start.md)
2. [Choose where to run it](./install/index.md)
3. [Go through first-run setup](./setup/first-run.md)
4. [Add your first database](./use/databases.md)

New to the words? See [How it works](./how-it-works.md). In a hurry? See [Questions and answers](./faq.md).
