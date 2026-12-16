---
title: Limits
---

# Limits

| What | Limit |
|---|---|
| Copies of MyDash running | **One.** See below |
| Sign-in lasts | 24 hours |
| Columns shown in a list by default | 6. A dashboard builder can choose others |
| Filter buttons for a column | 2 to 12 different values |
| Calendar | 500 records a month |
| Board | 2 to 8 stages |
| Persona name | 40 letters, digits, `-` or `_` |
| Role name | 40 characters |
| Reads sent to CrudApi together | 25 |
| App description | 4,000 characters |
| App script | 1 MB, MySQL |
| File upload | Set in CrudApi, usually 10 MB |
| Records in one delete | Set in CrudApi |

## One copy only

Run **one** copy of MyDash for an address. LoginLink lets each renewal key be used once. With several copies, two can use the same one, LoginLink treats it as stolen, and the person is signed out. One copy serves many people; give it more memory instead of adding copies.

This is why [Vercel](../install/vercel.md) and [Netlify](../install/netlify.md), which start copies by themselves, are only a trial.

## Short names that can't be used

An organization can't have the short name `start`, `setup`, `login`, `invalid`, `no-permission` or `api`. MyDash uses these addresses itself.

## Not in this version

- Storing files or pictures. Fields for them take a web address.
- Adding records from another system's API, or by copying from another table. CrudApi can do both; MyDash has no screen for it yet.
- Downloading a list as a file.
- Charts that add up amounts.
- Dashboard files in a private GitHub repository.
- Languages other than English.
