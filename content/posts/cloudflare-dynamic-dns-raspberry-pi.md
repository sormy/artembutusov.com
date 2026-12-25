---
title: "Dynamic DNS on Cloudflare with a Raspberry Pi"
description: "My Fios router can't update Cloudflare DNS, so the Raspberry Pi that runs Plex does it, for IPv4 and IPv6, with a short script and a systemd timer."
date: "2026-12-24T20:43:29-05:00"
---

My home internet has an IP address that changes now and then. To reach home by name, I kept a DNS
record, `home`, that followed it. For years a small PHP page on my EC2 server did the job: a device
at home opened the page, and the page wrote the caller's address into Route 53.

This month I moved my domains to Cloudflare and shut the server down, so the page went with it. I
needed a new way to keep `home` up to date.

## The router can't do it

The obvious place is the router, which always knows the current address. Mine is a Verizon Fios
router. Its Dynamic DNS page offers four providers: changeip.com, dyndns.com, easydns.com and
no-ip.com. Cloudflare isn't one of them, and there is no field for a custom address. The router
can't run my own code either: Verizon keeps it locked and updates its firmware on its own.

If your router offers Cloudflare, use that and stop reading. OpenWrt, pfSense and UniFi do.

## Something at home that is always on

I have a Raspberry Pi 4 that runs Plex, so it is on all the time and sits behind the same router.
It can ask Cloudflare for its public address and update the record through Cloudflare's API. Any
always-on Linux machine with `curl`, `jq` and systemd works the same way.

The Pi needs permission to change the record. In Cloudflare, under My Profile → API Tokens, create a
token from the **Edit zone DNS** template and limit it to your domain. That token can edit DNS
records of that one domain and nothing else.

Everything lives in one folder, `/opt/cf-ddns`, so it is easy to find and to remove. The token goes
into a file there that only root can read. Replace `example.com` with your domain here, once:

```sh
sudo install -d -m 755 /opt/cf-ddns
sudo install -m 600 /dev/null /opt/cf-ddns/config.env
sudo tee /opt/cf-ddns/config.env >/dev/null <<'EOF'
CF_API_TOKEN=paste-the-token-here
CF_ZONE=example.com
CF_RECORD=home.example.com
EOF
```

## The script

The script asks Cloudflare which address it sees, once over IPv4 and once over IPv6. It compares
each with its record, `A` for IPv4 and `AAAA` for IPv6, and changes a record only when they differ.
A missing record is created. If the network has no IPv6, as mine doesn't yet, that half is skipped.
The records aren't proxied through Cloudflare, so the name points at your real address, which is
what SSH or a VPN needs.

The two kinds of address point at different things. The IPv4 address belongs to the router and the
whole home shares it, so reaching a device behind it needs port forwarding. The IPv6 address belongs
to the Pi itself, and the router's IPv6 firewall decides whether anyone outside can reach it.

```sh
sudo tee /opt/cf-ddns/update.sh >/dev/null <<'EOF'
#!/bin/sh
# Points the A and AAAA records at this network's public addresses, only when they changed.
set -eu

API=https://api.cloudflare.com/client/v4
AUTH="Authorization: Bearer $CF_API_TOKEN"
TTL=60
TRACE_V4=https://1.1.1.1/cdn-cgi/trace
TRACE_V6=https://[2606:4700:4700::1111]/cdn-cgi/trace

api() { curl -fsS -H "$AUTH" -H "Content-Type: application/json" "$@"; }

# Prints the address Cloudflare sees at this URL, or nothing without that kind of route.
public_ip() { curl -fsS --max-time 10 "$1" 2>/dev/null | sed -n 's/^ip=//p'; }

update() {
  type=$1
  ip=$2
  [ -n "$ip" ] || return 0
  record=$(api "$API/zones/$zone/dns_records?type=$type&name=$CF_RECORD" | jq -c '.result[0] // empty')
  [ "$(echo "$record" | jq -r '.content // empty')" = "$ip" ] && return 0

  body=$(jq -nc --arg type "$type" --arg name "$CF_RECORD" --arg ip "$ip" --argjson ttl $TTL \
    '{type: $type, name: $name, content: $ip, ttl: $ttl, proxied: false}')
  if [ -z "$record" ]; then
    api -X POST "$API/zones/$zone/dns_records" --data "$body" >/dev/null
  else
    api -X PUT "$API/zones/$zone/dns_records/$(echo "$record" | jq -r .id)" --data "$body" >/dev/null
  fi
  echo "$CF_RECORD $type -> $ip"
}

zone=$(api "$API/zones?name=$CF_ZONE" | jq -r '.result[0].id')
update A "$(public_ip "$TRACE_V4")"
update AAAA "$(public_ip "$TRACE_V6")"
EOF
sudo chmod 755 /opt/cf-ddns/update.sh
```

## Running it every five minutes

A systemd timer runs the script a minute after boot and then every five minutes. Most runs find
nothing to change and exit without touching Cloudflare's records. The service hands the script the
settings from `config.env`, and `systemctl link` lets systemd use the units from `/opt/cf-ddns`.

```sh
sudo tee /opt/cf-ddns/cf-ddns.service >/dev/null <<'EOF'
[Unit]
Description=Update the home DNS record to the public IP
Wants=network-online.target
After=network-online.target

[Service]
Type=oneshot
EnvironmentFile=/opt/cf-ddns/config.env
ExecStart=/opt/cf-ddns/update.sh
EOF

sudo tee /opt/cf-ddns/cf-ddns.timer >/dev/null <<'EOF'
[Unit]
Description=Run cf-ddns every 5 minutes

[Timer]
OnBootSec=1min
OnUnitActiveSec=5min

[Install]
WantedBy=timers.target
EOF

sudo systemctl link /opt/cf-ddns/cf-ddns.service /opt/cf-ddns/cf-ddns.timer
sudo systemctl enable --now cf-ddns.timer
```

To check it, run it once by hand and read its log. The first run prints each record it set, with
its address; later runs print nothing until an address changes.

```sh
sudo systemctl start cf-ddns.service
journalctl -u cf-ddns.service -n 5
```

Keep the token file private. Anyone who reads it can change every DNS record of your domain, not
just `home`.
