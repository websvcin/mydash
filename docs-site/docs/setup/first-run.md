---
title: First-run setup
---

# First-run setup

A new MyDash shows its setup page whatever address you open. Have [these things](../before-you-start.md) ready.

## The setup code

First it asks for a **setup code**, so that only the person who runs the server can set it up. You'll find it:

- in MyDash's log, after `Setup code:`
- in `setup-code.txt` in the data folder
- or it's the `MYDASH_SETUP_CODE` you chose yourself

## The steps

| Step | What happens |
|---|---|
| **0 · Service addresses** | Type the addresses of your LoginLink and CrudApi. Choose **Check address**, then **Save**, for each. |
| **1 · Security keys** | MyDash makes its own keys. Paste your CrudApi platform developer key; it's checked before it's saved. |
| **Restart** | MyDash reads saved keys only when it starts. Restart it, then reload the page. |
| **2 · Connect CrudApi** | Shows what your key may do, and whether CrudApi and MyDash use the same LoginLink. |
| **3 · MyDash's own data** | MyDash needs one small database of its own, in CrudApi, for its list of organizations and settings. Choose an empty one or let CrudApi make one. MyDash shows the tables before it creates them. |
| **Restart** | Once more. |
| **4 · LoginLink** | Confirm MyDash's public address. Add the LoginLink platform credential if MyDash may create organizations. |
| **5 · First organization** | Create an organization or connect one you have, then sign in. |
| **6 · Review** | Finish. Setup then closes for good. |

## After setup

- **Back up the data folder.** See [Backup](../operate/backup.md).
- You can delete `setup-code.txt`; a finished install doesn't use it.
- [Add your first database](../use/databases.md).

## Start over

While setup is still in steps 0 to 3, **Start setup over** clears the saved keys. It asks for `MYDASH_SECRET_KEY`, which is in `data/mydash.env`. Nothing in CrudApi or LoginLink is deleted; remove unused workspaces and keys there yourself.
