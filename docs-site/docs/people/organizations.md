---
title: Organizations
---

# Organizations

One MyDash can serve many organizations. Each has its own people, databases and address, and never sees another's.

## Set one up

Open your MyDash address and choose **Create an organization**. There are four parts. You can leave and come back in the same browser.

### 1 · Your organization

- **I already have one:** enter its short name in LoginLink (the `acme` in `…/acme`) and a key from LoginLink: **Console → API access**.
- **Create one for me:** enter a name, your email and a password. Then make the key when asked. This works only if whoever runs MyDash [allowed it](../setup/first-run.md).

The key needs: **Manage apps, Manage app connectors, Manage roles, Manage users, Manage APIs, Manage app attributes**. Tick **Manage access requests** too, if LoginLink offers it, so the Requests tab can list requests.

### 2 · Where its data lives

- **Create one for me:** MyDash makes a CrudApi workspace named `md-` and your short name.
- **I already have one:** paste its Workspace Developer Key, with **Overview, Databases, Roles** and **LoginLink**. Add **Mint tokens** to [build new apps](../use/build-an-app.md).

### 3 · Link them

MyDash connects the two and shows five checks. If one fails, it says why and what to do.

One LoginLink organization serves one workspace. If yours already serves another, MyDash says which and changes nothing unless you agree.

### 4 · Sign in

Sign in once. That proves everything works, and you're done.

## MyDash admins

Owners and Admins in LoginLink run MyDash for their organization. To let someone else do it, choose **MyDash admins** at the top and enter their email. They need an account in your organization first, and get it the next time they sign in.

## Check the connections

**Connections** shows each link between MyDash, LoginLink and CrudApi, with a tick or what's wrong.

- **Check again** runs every check now.
- **Finish linking** repairs the link. It's safe to run more than once.
- **Replace organization key** swaps the LoginLink key, for example when a new version needs another permission. Revoke the old one in LoginLink afterwards.

To replace the CrudApi key, use **Settings → Building apps**. In both places MyDash checks the new key before keeping it.
