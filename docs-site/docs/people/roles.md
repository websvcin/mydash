---
title: Make your own roles
---

# Make your own roles

For when Reader, Writer and Editor don't fit. For example, a *Salary clerk* changes salaries and only sees employees. MyDash admins can do this.

1. Open the database's **Access → Roles** and choose **New role…**.
2. Give it a name and say what it's for.
3. Tick what it may do with each table: **See, Add, Change, Delete**. The last three tick **See** too.
   - **All tables, including ones added later** covers everything, now and in future.
4. Read the sentence below the table. It says in plain words what the role can do.
5. Choose **Create role**. Each step shows as it finishes.

To start from a built-in role, open it and choose **Make a role like this…**.

## Good to know

- The role works in this database only.
- A name can't be changed later. Make a new role instead.
- If the button isn't available, your platform admin must turn on **Own roles** for your workspace in CrudApi.
- **Copy now** appears if LoginLink didn't get its copy of the role. Choose it once.

## Delete a role

Choose **Delete**. MyDash shows how many people lose it; they lose it at once. Its [row rules](./row-rules.md) go too.
