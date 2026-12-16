---
title: Questions and answers
---

# Questions and answers

### Is it free?

Yes, for your own organization, commercially too. It's closed source, and you may not resell or copy it. LoginLink and CrudApi have their own terms. See [Support and licence](./support.md).

### Do I need LoginLink and CrudApi?

Yes, both. MyDash shows the screens; LoginLink signs people in and CrudApi reaches your data. They can run on other servers.

### Does MyDash copy my data?

No. It reads records when someone opens a page and keeps none. See [What MyDash stores](./reference/what-is-stored.md).

### Does the AI see my records?

No. It sees table and column names, when a dashboard is built. If you use **Describe it** for a new app, it also sees your description. The AI service is the one set up in your CrudApi.

### Does it change my database?

Not when you add it. After that, only when someone with the right role adds, changes or deletes a record.

### Which databases work?

Those your CrudApi supports. Building a new app needs MySQL.

### Can I use it without AI?

Yes. You get plain names and can change them under [Edit layout](./use/layout.md).

### Can several companies share one MyDash?

Yes. Each is a separate [organization](./people/organizations.md). But you may not sell MyDash to others as a service.

### I'm an admin. Why can't I see any records?

Running MyDash and seeing data are separate. Give yourself a role on the database's **Access** page.

### Can I add my logo?

There's no screen for it yet. The top bar shows your organization's initials and the dashboard's title, which you can change.

### What happens if CrudApi or LoginLink stops?

A bar at the top says which one isn't answering. Nothing is lost. People can continue when it's back.

### Where is the source code?

MyDash is closed source. The GitHub repository holds the documentation and the finished downloads.
