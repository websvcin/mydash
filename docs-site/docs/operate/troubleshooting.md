---
title: Troubleshooting
---

# Troubleshooting

Look in MyDash's log first: `docker logs mydash`, or your host's log page.

## It doesn't start

| You see | Do this |
|---|---|
| "can't write to its data folder" | Let MyDash's user write to `data`, or [enter settings by hand](./settings.md#enter-settings-by-hand) |
| "Cannot find module" | The upload is incomplete. Unzip the release again; keep `app.js` and `app` together |
| A syntax error at once | Node.js is too old. Use 20 or newer |
| "address already in use" | Something else uses the port. Set another `PORT` |

## Setup

| You see | Do this |
|---|---|
| "This server has no setup code" | Set `MYDASH_SETUP_CODE` in your host's settings and restart |
| The code isn't accepted | Use the one from the newest log or `data/setup-code.txt`. If you set `MYDASH_SETUP_CODE`, only that one works |
| "Saved, but this MyDash hasn't picked it up yet" | Restart MyDash, then reload the page |
| After the restart, setup is back at step 0 | The data folder wasn't kept. With Docker, check `-v mydash-data:/app/data` |
| CrudApi or LoginLink "not reachable" | Open the address from the server itself, not from your own computer |

## Sign-in

| You see | Do this |
|---|---|
| Sign-in works, then you're asked again | You opened MyDash with `http://`. Use [HTTPS](../install/https.md) |
| People are signed out at random | More than one copy of MyDash is running. Run [one only](../reference/limits.md#one-copy-only) |
| "One more step" or **Finish linking** on the home page | An admin chooses it. It's safe to repeat |
| LoginLink says the return address isn't allowed | MyDash's public address (setup step 4) must match what people type, exactly |
| "Page not found" for a database | The person has no role in it. Give one under **Access** |
| "No layout for you" | They have a role but no [persona](../people/personas.md) |

## Dashboards

| You see | Do this |
|---|---|
| The first page after a quiet time is slow | MyDash is waiting for CrudApi to wake up. Later pages are fast |
| "CrudApi has no AI key yet" | Your CrudApi is an older version. Upgrade it to build with plain names, or have a platform admin set a key in CrudApi → Host Settings → Integrations → AI |
| "Generated, not saved yet" | CrudApi couldn't write to GitHub. A platform admin checks owner, repository and token in CrudApi's Host Settings |
| Building needs the "Dashboard builder" role | Give it to yourself on the database's **Access** page |
| A new table doesn't show | Choose **Generate again** |
| "View only" for an Editor | Reload. If it stays, check the person's role, then CrudApi's own log |
| The dashboard file can't be read | Its GitHub repository must be [public](../use/databases.md#where-the-dashboard-file-is-kept) |

Still stuck? [Contact support](../support.md) with the version, what you did and the message you saw. Never send keys.
