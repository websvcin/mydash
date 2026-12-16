---
title: Your own server (no Docker)
---

# Install on your own server

For Linux or Windows with **Node.js 20 or newer** (`node -v` shows it).

## Linux

1. **Unzip it** in its own folder, owned by its own user.

   ```bash
   sudo useradd --system --home /opt/mydash mydash
   sudo mkdir -p /opt/mydash
   sudo unzip mydash-v1.0.134.zip -d /opt/mydash
   sudo chown -R mydash:mydash /opt/mydash
   ```

2. **Make it a service** that starts with the server. Save this as `/etc/systemd/system/mydash.service`:

   ```ini
   [Unit]
   Description=MyDash
   After=network-online.target

   [Service]
   User=mydash
   WorkingDirectory=/opt/mydash
   ExecStart=/usr/bin/node app.js
   Environment=PORT=3000
   Environment=MYDASH_HOST=127.0.0.1
   Restart=always

   [Install]
   WantedBy=multi-user.target
   ```

3. **Start it** and read the setup code:

   ```bash
   sudo systemctl enable --now mydash
   sudo cat /opt/mydash/data/setup-code.txt
   ```

4. Put [HTTPS in front](./https.md), open your address and follow [First-run setup](../setup/first-run.md). To restart: `sudo systemctl restart mydash`.

## Windows

Unzip to `C:\mydash`, open a terminal there and run `node app.js`. The setup code is in `data\setup-code.txt`. Run it as a service with the tool your company uses, such as NSSM or Task Scheduler at start-up.
