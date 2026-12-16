---
title: Keys and permissions
---

# Keys and permissions

MyDash uses a few keys from LoginLink and CrudApi. Give each one only what is listed.

| Key | Made in | Permissions | Given in |
|---|---|---|---|
| **Platform Developer Key** | CrudApi admin console → Developer API | Tenants, Support view, Access model, LoginLink | Setup, step 1 |
| **Platform credential** (optional) | LoginLink Admin → Platform Settings → Platform API Access | CreateTenants | Setup, step 4 |
| **Organization key**, one per organization | LoginLink Console → API access | Manage apps, Manage app connectors, Manage roles, Manage users, Manage APIs, Manage app attributes. Also Manage access requests, if offered | When adding the organization |
| **Workspace Developer Key**, one per organization | CrudApi workspace → Developer API. MyDash makes it when it creates the workspace | Overview, Databases, Roles, LoginLink. Also Mint tokens, to build new apps | When adding the organization |
| **MyDash's own data key** | Made by MyDash | Only MyDash's own database | Setup, step 3 |

For MyDash's own workspace in setup step 3, an existing one needs a key with Overview, Databases, Roles and **API credentials**.

## Adding a permission later

Neither product adds a permission to an existing key. Make a new key with everything ticked, replace it in MyDash, then revoke the old one.

## If a key leaks

Revoke it where it was made, make a new one, and replace it:

- **Organization key:** Connections → Replace organization key
- **Workspace key:** Settings → Building apps
- **Platform Developer Key:** change `MYDASH_CRUDADMIN_DEVELOPER_KEY` in [settings](../operate/settings.md) and restart
- **`MYDASH_SESSION_SIGNING_KEY`:** replace it and restart. Everyone signs in again
- **`MYDASH_SECRET_KEY`:** [contact support](../support.md) first. Replacing it makes saved secrets unreadable
