---
title: Address and HTTPS
---

# Address and HTTPS

People must open MyDash with `https://`. Their sign-in is kept in a cookie that browsers send only over HTTPS. (`http://localhost` is the exception, for trying it on your own computer.)

Render, Vercel, Netlify, Plesk and cPanel do this for you. With Docker or your own server, put a web server in front.

## Caddy (simplest)

Caddy gets and renews the certificate itself. `Caddyfile`:

```
dash.example.com {
    reverse_proxy 127.0.0.1:3000
}
```

## nginx

```nginx
server {
    listen 443 ssl;
    server_name dash.example.com;
    ssl_certificate     /etc/letsencrypt/live/dash.example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/dash.example.com/privkey.pem;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-Host $host;
        proxy_read_timeout 300s;
        client_max_body_size 25m;
    }
}
```

## Tell MyDash its address

Setup step 4 saves MyDash's public address. LoginLink sends people back there after sign-in, so it must be exactly what people type. MyDash must sit at the top of a domain or subdomain; `example.com/mydash` doesn't work.
