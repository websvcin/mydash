---
title: Upgrade
---

# Upgrade

Read the [changelog](../changelog.md), [back up](./backup.md), then:

**Docker**

```bash
docker pull websvcin/mydash:1.0.134
docker rm -f mydash
# then the same "docker run" as before, with the new version
```

**Plesk, cPanel or your own server**

1. Stop MyDash.
2. Delete the `app` folder. **Keep `data`.**
3. Unzip the new release over the rest.
4. Start MyDash.

**Render:** change the version in the image address and deploy.

Check the version at `https://your-mydash/api/version/`.

## Go back

Do the same with the older version. Use exact versions, such as `1.0.134`, so you always know what runs.
