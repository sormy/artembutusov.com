---
title: "Running Qwen4 at home with Basalt and Claude Code"
description: "My gaming PC got a job: Basalt serves the Qwen4 model from its RTX 5090 on Debian, and Claude Code on my Mac uses it over the home network."
date: "2026-12-20T13:45:21-05:00"
lastmod: "2026-12-23T16:40:35-05:00"
---

I have a quiet, capable PC at home: an HP OMEN MAX 45L with an NVIDIA RTX 5090, an AMD Ryzen 9,
64 GB of RAM and two 2 TB SSDs. HP calls it a gaming desktop. It came with Windows 11 Pro. Windows
is out, Debian 13 is in, and the PC now has a job :-)

I work on a Mac, which is a lovely computer with no RTX 5090 in it. So the PC runs
[Basalt](https://github.com/jesdga95/basalt), which serves the Qwen4 model on the home network. On
the Mac I type `claude-local` and get the usual Claude Code, except that the PC does the
thinking. Here is how I set it up.

## What you need

- Debian 13 on x86-64, an NVIDIA Blackwell GPU (RTX 50 series) and driver R580 or newer.
- At least 35 GB of free disk space. The model is not on a diet.
- Python 3.12 or later. Debian 13 comes with 3.13.
- Claude Code on the Mac.
- Both computers on the same trusted home network, with SSH from the Mac to the PC.

My PC is called `omen` in the Mac's SSH config. That's the only name you need to replace with yours,
unless you are me.

## Installing Basalt

I like my mess in one place, so it all lives under `/opt/basalt`. The files there belong to root, so
create and edit them with `sudo`.

These commands find the latest release and unpack it. I run v0.11.0, but this post will age faster
than the PC. On the PC:

```sh
sudo install -d -o root -g root -m 0755 \
  /opt/basalt/app /opt/basalt/cache/uv /opt/basalt/etc /opt/basalt/systemd
RELEASES=https://github.com/jesdga95/basalt/releases
VERSION=$(basename "$(curl -fsSLo /dev/null -w '%{url_effective}' "$RELEASES/latest")")
curl -fL --retry 3 -o /tmp/basalt.tar.gz \
  "$RELEASES/download/$VERSION/basalt-$VERSION-linux-x64.tar.gz"
sudo tar -xzf /tmp/basalt.tar.gz --strip-components=1 -C /opt/basalt/app
```

Basalt needs a Python environment and the CUDA 13 cuBLAS libraries. `uv` sets up both and leaves the
system Python alone, which is the kindest thing you can do to a system Python. cuBLAS gets its own
folder, so no path here depends on the Python version:

```sh
curl -LsSf https://astral.sh/uv/install.sh | sh
sudo install -m 0755 "$HOME/.local/bin/uv" /opt/basalt/app/bin/uv
cd /opt/basalt/app
sudo env UV_CACHE_DIR=/opt/basalt/cache/uv /opt/basalt/app/bin/uv sync
sudo env UV_CACHE_DIR=/opt/basalt/cache/uv \
  /opt/basalt/app/bin/uv pip install \
  --target /opt/basalt/cuda nvidia-cublas
```

Basalt comes with its own doctor. The visit is free:

```sh
sudo env LD_LIBRARY_PATH=/opt/basalt/cuda/nvidia/cu13/lib \
  /opt/basalt/app/bin/basalt doctor
```

## Getting the model

Two downloads have almost the same name, because naming things is hard. Basalt needs
[its own pack](https://huggingface.co/jesdga/Qwen4-35B-A3B-Basalt), a single 34.4 GB `.basalt`
file. [NVIDIA's checkpoint](https://huggingface.co/nvidia/Qwen4-35B-A3B-NVFP4) is for vLLM and
SGLang and won't work here. Better to learn that now than 34 GB later.

```sh
sudo env UV_CACHE_DIR=/opt/basalt/cache/uv \
  /opt/basalt/app/bin/uv tool run --from huggingface-hub hf download \
  jesdga/Qwen4-35B-A3B-Basalt \
  Qwen4-35B-A3B-NVFP4.basalt --local-dir /opt/basalt/app/models
```

This is a good moment for a coffee.

## Configuring it

Basalt gets its own user, with no password and no login shell. It serves a model; it doesn't need to
read my email. Its home is inside `/opt/basalt`, so its log stays there too:

```sh
sudo useradd --system --user-group --home-dir /opt/basalt/home --create-home \
  --shell /usr/sbin/nologin basalt
sudo usermod -aG basalt "$USER"
```

The second command puts you in the `basalt` group, because the Mac will log in as you to read the
API key. The model will be reachable from the network, so it needs one. I trust my home network,
but I've met smart TVs:

```sh
sudo sh -c 'umask 027; openssl rand -hex 32 > /opt/basalt/etc/api-key'
sudo chown root:basalt /opt/basalt/etc/api-key
sudo chmod 0640 /opt/basalt/etc/api-key
```

The rest goes into `/opt/basalt/app/basalt_config.json`:

```json
{
  "version": 2,
  "models": [
    {
      "model": "models/Qwen4-35B-A3B-NVFP4.basalt",
      "alias": "qwen4",
      "gpu": "0",
      "kv": "int8",
      "max-context": 1000000,
      "ple-io": "ram",
      "vision": "dynamic",
      "max-running": 1
    }
  ],
  "server": {
    "host": "0.0.0.0",
    "port": 11434
  }
}
```

Qwen4 can hold up to 1,048,576 tokens of context. I set a round million, because it leaves a small
margin and because I get to say "a million". `"kv": "int8"` stores that context in a compact form to
save GPU memory, and it's what Basalt
[recommends for this model](https://github.com/jesdga95/basalt/blob/main/docs/models/qwen4-35b-a3b.md).

System RAM matters too. `"ple-io": "ram"` keeps an 11.5 GB table of the model in RAM, which is
faster than reading it from the SSD. Any part of the model that doesn't fit on the card goes to RAM
as well. My 64 GB is enough for this. If you have less, set `ple-io` to
`direct`, and the table stays on the SSD.

`0.0.0.0` means the server answers on every network the PC is connected to, so the config doesn't
care which address the router hands out.

Basalt's usual port is 8080, which is also the usual port for everything else, so I took 11434. Yes,
that's Ollama's port. If you have an emotional attachment to Ollama, keep it and pick another port
for Basalt. Just remember that a model loaded in Ollama eats the same VRAM and RAM, and Basalt has
already helped itself to most of the card.

Whatever the port, don't forward it on the router: the key travels over plain HTTP, which is fine at
home and nowhere else. This one is not a joke.

## Starting it with the PC

I want the model to be there after a reboot without me being there too, so Basalt runs as a systemd
service, `/opt/basalt/systemd/basalt.service`:

```ini
[Unit]
Description=Basalt Qwen4 inference server
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
User=basalt
SupplementaryGroups=video render
WorkingDirectory=/opt/basalt/app
Environment=LD_LIBRARY_PATH=/opt/basalt/cuda/nvidia/cu13/lib
ExecStart=/opt/basalt/app/bin/basalt serve --config /opt/basalt/app/basalt_config.json --api-key-file /opt/basalt/etc/api-key
Restart=on-failure
RestartSec=5
LimitMEMLOCK=infinity

[Install]
WantedBy=multi-user.target
```

Turn it on:

```sh
sudo chmod 0644 /opt/basalt/systemd/basalt.service
sudo ln -s /opt/basalt/systemd/basalt.service /etc/systemd/system/basalt.service
sudo systemctl daemon-reload
sudo systemctl enable --now basalt.service
```

systemd says `active` right away. systemd is an optimist: the model takes several more seconds to
load. Ask Basalt itself, and wait for `loaded: true`:

```sh
curl -sS -H "Authorization: Bearer $(sudo cat /opt/basalt/etc/api-key)" \
  http://localhost:11434/health
```

## Connecting the Mac

The last piece is a small script on the Mac, `~/.local/bin/claude-local`. It asks the PC for
its home address and the key over SSH, checks that Basalt is awake, and starts Claude Code pointed
at it:

```bash
#!/bin/bash
set -euo pipefail

HOST=omen
PORT=11434

read -r ADDRESS TOKEN < <(ssh -o BatchMode=yes "$HOST" \
  'echo "$(hostname -I | cut -d" " -f1) $(cat /opt/basalt/etc/api-key)"') || true
BASE_URL="http://$ADDRESS:$PORT"

if [[ -z "$TOKEN" ]]; then
  echo "claude-local: could not read the Basalt API key from $HOST" >&2
  exit 1
fi

if ! curl --fail --silent --show-error --connect-timeout 3 --max-time 5 \
  -H "Authorization: Bearer $TOKEN" "$BASE_URL/health" >/dev/null; then
  echo "claude-local: Basalt is not reachable at $BASE_URL" >&2
  exit 1
fi

export ANTHROPIC_BASE_URL="$BASE_URL"
export ANTHROPIC_AUTH_TOKEN="$TOKEN"
export ANTHROPIC_MODEL=qwen4
export CLAUDE_CODE_MAX_CONTEXT_TOKENS=1000000
export ANTHROPIC_DEFAULT_SONNET_MODEL=qwen4
export ANTHROPIC_DEFAULT_OPUS_MODEL=qwen4
export ANTHROPIC_DEFAULT_HAIKU_MODEL=qwen4

exec claude --model qwen4 "$@"
```

Claude Code has never heard of `qwen4` and doesn't know how much context it has, so
[the script tells it](https://code.claude.com/docs/en/model-config#correct-the-window-for-a-gateway-or-custom-model-id).
Keep that number equal to `max-context` in the Basalt config, so Claude Code compacts the
conversation before the server runs out of room.

Make it executable and give the model its first assignment:

```sh
chmod 0755 ~/.local/bin/claude-local
claude-local -p --output-format text 'Reply with exactly READY.'
```

If 35 billion parameters manage to say `READY`, you're done. Run `claude-local` in any project.
Plain `claude` works as before, with its own settings, and suspects nothing.

## Living with it

My favorite part is that Qwen4 and Claude can work together. Claude Code sessions on the same
machine can message each other, so Qwen4 in one terminal and a real Claude model in another can
share a project. In my experience they cooperate well, and nobody has to schedule a meeting.

You also decide how hard Qwen4 thinks, with the usual `/effort` command or at the start:

```sh
claude-local --effort low
```

It knows `low`, `high` and `xhigh`; `medium` counts as `high`, and `max` as `xhigh`. More effort
means more thinking and a longer wait. Pick a level early: changing it in the middle of a
conversation can make the model read everything again from the start.

One thing doesn't fully work: Auto mode, because its server-side checks don't support models other
than Claude. For now Claude Code shows a notice and checks actions with separate requests, but
[those end on February 16, 2027](https://code.claude.com/docs/en/auto-mode-classifier-billing).
After that, the actions it would have checked may need your approval or be denied. With Qwen4, use
Manual or Accept edits mode. Someone should keep an eye on the new guy, and it's you.
