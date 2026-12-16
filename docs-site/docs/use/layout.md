---
title: Change the layout
---

# Change the layout

You need the **Dashboard builder** role in the database.

1. Choose **✎ Edit layout** at the top. A yellow bar appears.
2. Go to any screen and choose its **✎ Customize** button.
3. Your changes show at once, but only to you. They stay in this browser until you publish.
4. Choose **Publish…**, add a short note, and confirm. Others get it the next time they open or reload the dashboard.

**Changes** lists what you did, with undo.

## What you can change

| Screen | You can |
|---|---|
| **Menu** | Rename, reorder and hide groups and tables; move a table to another group; choose icons and colours |
| **Home page** | Title and description; rename, reorder and hide tabs; choose which opens first (★); [charts](./home.md#add-charts) |
| **Lists** | Column order, names and which show; buttons; ready-made views; choice colours; rows per page; the message for an empty list |
| **Record page** | Sections, and which related lists show |
| **Forms** | See below |
| **Footer** | The text at the bottom of every page |

## Forms

Choose **✎ Customize this form** on Add or Edit. Drag fields to reorder. Click one for its settings:

| Setting | Example |
|---|---|
| **Don't ask — always save as…** | A list of clients that always saves *Type: Client* |
| **Show, but can't change** | The invoice number on Edit |
| **Help text** | "As printed on the invoice" |
| **Show only when** | Show *Exit reason* only when *Status* is *Left* |
| **Narrow the pick list** | Only the states of the chosen country |
| **How a linked record is named** | "Goods and Services Tax (GST)" |
| **Kind of value** | Treat a text column as an email or web address |

"Don't ask — always save as…" fills the form in. It isn't a rule: another program can still write a different value. For a rule, set it in the database.

## For some people only

In the yellow bar, choose a persona in **Layout for**. Your changes then apply only to people with that [persona](../people/personas.md). Names and field settings are shared, so change those under **Everyone**.

## Versions

**Versions** lists every published layout, with who and when. **Restore this version** makes it the newest one. Nothing is ever lost.

If someone published while you were editing, MyDash stops and keeps your changes. Start from the latest version and apply them again.

## Hiding isn't protecting

A hidden table or field is only tidied away. Someone whose role allows it can still reach it. To protect data, use [roles](../people/access.md) and [row rules](../people/row-rules.md).
