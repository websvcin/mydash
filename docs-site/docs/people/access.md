---
title: Who can do what
---

# Who can do what

| Level | Who | What they may do |
|---|---|---|
| **Organization** | Owner or Admin in LoginLink | Everything a MyDash admin may, and manage people |
| **MyDash** | MyDash admin | Add, build and remove databases; give people access |
| **One database** | Anyone with a role in it | Only what the role says, in that database |

**Admins don't see records automatically.** They need a role in the database too, and can give it to themselves.

Someone with no role in a database doesn't see that it exists.

## Built-in roles

| Role | Read | Add and change | Delete | Change the layout |
|---|---|---|---|---|
| Reader | ✓ | | | |
| Writer | ✓ | ✓ | | |
| Editor | ✓ | ✓ | ✓ | |
| Dashboard builder | Table and column names only | | | ✓ |

A person can hold several. To give access to some tables only, [make your own role](./roles.md).

## Add people

They need an account in your LoginLink organization first. MyDash doesn't send invitations.

1. On the database's card, choose **Access**.
2. Choose **Add people…** and enter one or more emails, separated by commas.
3. Pick a role and a persona, then **Add**.

Opening a database needs a role **and** a [persona](./personas.md). Anyone missing one is marked in amber, with a button to fix it.

## Let people ask

1. On the **Roles** tab, set **Who can ask for it**: **With a shared link**, **Anyone in the organization**, or **Nobody; managers add**.
2. For a link, choose **Copy request link** and send it.
3. Requests appear on the **Requests** tab. Choose how long the access lasts, then **Approve** or **Decline**.

If the tab says it can't list requests, approve them in LoginLink under **Users & Access → Access Requests**, then give the person a persona here.

## Take access away

Remove a role with **×** beside it. Removing the last one signs them out of that database at once.

To stop someone everywhere, end their access in LoginLink.

## Managers

A manager looks after the people of one database without being a MyDash admin. Managers are chosen in LoginLink, on the app named "MyDash · your database". They can give and remove roles and personas, but can't create roles.
