---
title: Security and privacy
---

# Security and privacy

## Where things are

- **Your business data** stays in your databases. MyDash passes it through and keeps no copy.
- **Passwords** are LoginLink's. MyDash never sees them.
- **MyDash's own records** are organizations, connections and people's choices. Secrets in them are encrypted. See [What MyDash stores](./what-is-stored.md).
- **Dashboard files** hold table and column names and are [public](../use/databases.md#where-the-dashboard-file-is-kept).

## What MyDash contacts

Your LoginLink, your CrudApi, and GitHub for dashboard files. CrudApi contacts its AI service when a dashboard is built. Nothing is reported to us. A notification service is contacted only if you set `MYDASH_NOTIFY_URL`.

## Keep it safe

- Use HTTPS, and keep the `data` folder out of the web's reach.
- Finish setup soon after installing.
- Give people the smallest role that lets them work.
- Give keys [only the permissions listed](./keys.md).
- Hiding something in the layout doesn't protect it. Use roles and row rules.
- Install new releases, for MyDash, LoginLink and CrudApi.

## Report a problem

Write to [sales@websvc.in](mailto:sales@websvc.in) with "MyDash security" in the subject, or call +91 63638 58568. Please don't post it publicly.
