---
title: Health checks
---

# Health checks

| Address | What it tells you |
|---|---|
| `/api/healthz/` | MyDash itself is running: `{"status":"ok"}`. Use this for your host's health check. |
| `/api/health/` | Whether MyDash can reach LoginLink, CrudApi and its own records |
| `/api/version/` | The version |

Don't use `/api/health/` to restart MyDash automatically: it reports other services, and a restart won't fix those.

MyDash shows people a bar at the top when LoginLink or CrudApi isn't answering.
