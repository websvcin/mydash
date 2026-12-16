---
title: What MyDash stores
---

# What MyDash stores

MyDash keeps none of your business records. It has one small database of its own, in your CrudApi:

| Table | Holds |
|---|---|
| `orgs` | Organizations, and how each is linked to LoginLink and CrudApi |
| `database_connections` | Which databases each organization shows |
| `database_apps` | The LoginLink app of each database |
| `config_generations` | When each dashboard was built, and any error |
| `session_tokens` | Sign-ins to each database, until they end |
| `user_preferences` | Each person's MyDash settings |
| `layout_choices` | Which layout a person opens with |
| `platform_settings` | MyDash's public address and setup state |

Keys, client secrets and tokens in these tables are encrypted with `MYDASH_SECRET_KEY` (AES-256-GCM).

## On the server

The `data` folder holds `mydash.env` (MyDash's own keys) and `setup-code.txt`.

## In people's browsers

- A sign-in cookie that scripts on the page can't read. It lasts up to 24 hours.
- Dashboard files, so pages open faster. They describe screens, not records.
- Unpublished layout changes and new-app drafts.
- Names and emails of accounts used on that browser, until removed.

## In memory

To stay fast, MyDash remembers some answers for a few minutes. It never shares one person's records with another.
