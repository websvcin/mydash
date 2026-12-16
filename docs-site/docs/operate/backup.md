---
title: Backup and moving
---

# Backup and moving

Two things make up a MyDash install:

1. **The data folder**, with its keys. Small, and rarely changes.
2. **MyDash's own database** in CrudApi: organizations, connections, people's choices. Back it up like your other databases.

Your business data is in your own databases. MyDash keeps no copy.

## Back up the data folder

Docker:

```bash
docker cp mydash:/app/data ./mydash-data-backup
```

Elsewhere, copy the `data` folder. Keep the copy somewhere private: it holds keys.

:::danger
Without `MYDASH_SECRET_KEY`, MyDash can't read the secrets it saved, and every organization must be connected again.
:::

## Move to another server

1. Install the **same version** on the new server, but don't go through setup.
2. Stop it, put your `data` folder in place, start it.
3. Point your web address at the new server.

If the address itself changes, MyDash's saved public address and the return addresses in LoginLink must change too. Write to [support](../support.md) first.
