---
title: How it works
---

# How it works

## From your database to a dashboard

1. **You add a database.** CrudApi keeps how to reach it; MyDash doesn't store the database password.
2. **CrudApi reads its shape:** tables, columns and the links between them. Not your records.
3. **AI suggests** groups and friendly names, if CrudApi has an AI key. It sees table and column names only. Without AI you get plain names.
4. **CrudApi saves one dashboard file** in its GitHub repository. The file describes screens, not data.
5. **MyDash draws the screens** from that file.
6. **People work.** Every read and change goes to CrudApi as the signed-in person, and CrudApi checks their role each time.

## What happens when someone opens a dashboard

| Step | Who checks | If it fails |
|---|---|---|
| They're signed in | MyDash and LoginLink | Sign-in page |
| Their access wasn't ended | LoginLink | Back to sign-in |
| They're in the workspace, and it lets them reach this database | CrudApi | A page saying what's missing |
| They hold a role that reads records | LoginLink keeps it, CrudApi applies it | **Request access**, or a manager gives one |
| They hold a persona | LoginLink keeps it | Their manager gives one |

Only then does the dashboard show. **Your access to this dashboard**, in the account menu, shows the same list later.

## Words you'll meet

| Word | Meaning |
|---|---|
| **Organization** | Your company or team. It has its own people in LoginLink and its own address in MyDash, such as `/acme` |
| **Workspace** | Where an organization's databases live in CrudApi |
| **Database** | One of your databases, shown as one dashboard |
| **Dashboard file** | The file that describes a dashboard's screens |
| **Role** | What a person may do in one database |
| **Persona** | Which screens a person gets in one database |
| **Row rule** | Limits a role to some of the records |
| **MyDash admin** | Runs MyDash for an organization: adds databases and gives people access |
| **Manager** | Someone who may give people access to one database only |
| **Platform admin** | Whoever runs your CrudApi or LoginLink server |

## Who keeps what

| Fact | Kept in |
|---|---|
| People, passwords, who holds which role or persona | LoginLink |
| Databases, what each role may do, row rules, the audit log of changes | CrudApi |
| How a dashboard looks | Its dashboard file |
| Which databases an organization shows, people's chosen layout | MyDash |

Each fact has one home, so the products can't disagree about it. See [What MyDash stores](./reference/what-is-stored.md).
