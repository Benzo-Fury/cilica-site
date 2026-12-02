---
title: Reverse proxy
description: Why a Cilica server needs a reverse proxy, what the proxy must pass through, and starting configurations for Caddy and nginx.
---

A Cilica server does not handle TLS itself. A reverse proxy sits in front of it, holds the certificate, and passes requests on to port 8080.

## Why one is required

- **The public address must be `https`.** In production the server refuses to start with an `http` address in `CILICA_PUBLIC_URL`.
- **The app requires it.** The desktop app accepts plain `http` only for `localhost`, `127.0.0.1` and `::1`. A server on your local network needs TLS too.
- **The server listens in plain HTTP.** With Docker Compose it is published only on `127.0.0.1:8080`, so nothing reaches it until a proxy on the same machine does.

Give the server a host name of its own. Hosting it under a path of another site, such as `https://example.com/cilica`, is not supported.

## What the proxy must pass through

Most proxy defaults suit ordinary web pages. A Cilica server needs three things that some defaults block.

| Requirement | Why | What breaks without it |
| --- | --- | --- |
| WebSocket upgrades on `/api/v1/realtime` and `/api/v1/transcribe/stream` | Live updates, presence, and streamed transcription use WebSockets. | Changes arrive late, cursors do not show, and cloud transcription through the server fails. |
| Request bodies up to 512 MiB | Files upload through the server when it stores them on disk. One file can be up to 512 MiB. | Larger attachments fail to upload. nginx allows only 1 MiB unless you raise it. |
| Long-lived responses, without buffering | A reply from a model streams for up to 15 minutes. Live connections stay open, and the server closes one only after 120 seconds of silence. | Long replies are cut off, or arrive all at once at the end. |

The server sends its own security headers, including `Strict-Transport-Security` when the public address is `https`. You do not need to add them in the proxy.

## Tell the server about the proxy

Behind a proxy, every request reaches the server from the proxy's address. The server uses the client's address for rate limits, for API key address allowlists and in the audit log, so it needs the real one. Two settings control where it reads it from.

### `CILICA_TRUSTED_PROXIES`

How many proxies in front of the server add the client's address to the `X-Forwarded-For` header.

| Value | Meaning |
| --- | --- |
| `false` or `0` | No proxy. The server uses the address of the connection itself. This is the default. |
| `true` or `1` | One proxy. The usual choice. |
| `2` to `10` | That many proxies in a row, for example a content delivery network in front of your own proxy. |

The server reads the client's address that many entries from the end of the header. A client can add entries at the front of the header, but never at the end, so it cannot choose its own address.

> **Warning:** Set the number to exactly the number of proxies you run. If it is too high, a client can pick the address the server sees, and get round rate limits and address allowlists. If it is too low, everyone appears to come from your proxy and shares one set of sign-in limits.

### `CILICA_CLIENT_IP_HEADER`

Some proxies and networks set a header of their own to the client's address, replacing anything the client sent. Cloudflare's `CF-Connecting-IP` is one. Name that header here and the server uses it instead of `X-Forwarded-For`.

```ini
CILICA_CLIENT_IP_HEADER=cf-connecting-ip
```

Use this only when the proxy always overwrites the header. If a client can send it straight to your server, the client can choose its address.

## Caddy

Caddy gets and renews the certificate itself, passes WebSocket upgrades, sets `X-Forwarded-For`, and puts no limit on upload size. This is a starting point.

```text
notes.example.com {
	reverse_proxy 127.0.0.1:8080
}
```

Set this on the server:

```ini
CILICA_TRUSTED_PROXIES=true
```

## nginx

nginx needs each requirement spelled out. This is a starting point: change the host name and certificate paths, and get the certificate with the tool you already use.

```nginx
map $http_upgrade $connection_upgrade {
    default upgrade;
    ''      close;
}

server {
    listen 80;
    server_name notes.example.com;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl;
    server_name notes.example.com;

    ssl_certificate     /etc/ssl/notes.example.com/fullchain.pem;
    ssl_certificate_key /etc/ssl/notes.example.com/privkey.pem;

    # Files of up to 512 MiB upload through the server
    client_max_body_size 512m;

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_http_version 1.1;

        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;

        # WebSocket upgrades for /api/v1/realtime and /api/v1/transcribe/stream
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection $connection_upgrade;

        # Streamed replies last up to 15 minutes and must not be buffered
        proxy_read_timeout 900s;
        proxy_send_timeout 900s;
        proxy_buffering off;
        proxy_request_buffering off;
    }
}
```

Set this on the server:

```ini
CILICA_TRUSTED_PROXIES=true
```

What each part is for:

| Lines | Purpose |
| --- | --- |
| `client_max_body_size 512m` | Lets large files through. The nginx default is 1 MiB. |
| `proxy_http_version 1.1`, `Upgrade`, `Connection` | Pass WebSocket upgrades. |
| `X-Forwarded-For $proxy_add_x_forwarded_for` | Adds the client's address to the end of the header, which is where the server reads it. |
| `proxy_read_timeout`, `proxy_send_timeout` | Keep long replies and live connections open. The nginx default is 60 seconds. |
| `proxy_buffering off`, `proxy_request_buffering off` | Pass streamed replies as they arrive, and uploads without first writing them to the proxy's disk. |

## Check it works

1. Open `https://notes.example.com/healthz`. It answers `{"ok":true}`.
2. Open `https://notes.example.com/readyz`. It answers when the server can reach its database.
3. Open `https://notes.example.com/.well-known/cilica`. It returns a short JSON document with the server's name and what it offers. This is what the app reads when you type the server's address.
4. After the [first run](/docs/self-hosting/first-run/), sign in from the app on two computers and edit the same note. Changes that appear within a second or two show that WebSockets get through.

## A separate address for the dashboard

By default the dashboard is at `/admin` on the public address. You can move it to its own port with `CILICA_ADMIN_PORT`, and keep that port off the internet. See [Admin dashboard](/docs/self-hosting/admin-dashboard/) and [Configuration](/docs/self-hosting/configuration/).

## Related

- [Quick start with Docker Compose](/docs/self-hosting/quick-start/)
- [First run](/docs/self-hosting/first-run/)
- [Configuration](/docs/self-hosting/configuration/)
- [Troubleshooting](/docs/self-hosting/troubleshooting/)

<!-- CHECK: neither proxy configuration has been run against a live Cilica server. Test both (sync, a file near 512 MiB, a long streamed reply, realtime, streamed transcription) before publishing. -->
<!-- CHECK: the proxy requirements (WebSocket paths, 512 MiB bodies, long responses) are implied by the code but written in no server doc. Confirm the list is complete, for example whether the server needs X-Forwarded-Proto or the original Host header. The nginx example passes Host and does not set X-Forwarded-Proto. -->
<!-- CHECK: the statements about Caddy's defaults (automatic certificates, WebSocket pass-through, X-Forwarded-For, no body limit, streaming without buffering) and nginx's defaults (1 MiB body, 60 s timeouts) come from those products, not the Cilica repo. Confirm against current versions. -->
<!-- CHECK: "/readyz answers when the server can reach its database" and the exact /healthz body are from the inventory (section 10). The page does not show the /readyz body because it was not confirmed. -->
<!-- CHECK: "Changes that appear within a second or two" is an informal test, not a measured figure. Reword if a firmer check exists. -->
