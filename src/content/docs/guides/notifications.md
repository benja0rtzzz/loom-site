---
title: Notifications
description: Alert a person when a condition holds. Loom decides when, never the model.
sidebar: { order: 5 }
---

A notification rule fires on a CEL condition that Loom evaluates each cycle. The model never decides
to send one; it can only influence it through validated output fields the condition reads, such as
`out.severity`.

```yaml
notifications:
  disk_critical:
    when: "m.disk_pct_avg > 90"
    severity: critical
    message: "Fleet-average disk usage is critical."
    cooldown: 1h
    max_per_day: 3
    channels: [ops]

notification_channels:
  ops:
    transport: webhook
    target: https://ntfy.sh/my-fleet
```

- **`cooldown`** stops a rule from firing again too soon.
- **`max_per_day`** caps how often a rule fires in any 24 hours. A firing over the cap is stored as
  suppressed and sent to no channel, so you can still see it.
- **Every notification is stored first**, then delivered, so none is lost if delivery fails.

## When rules are checked

Rules are checked once per cycle, and Loom schedules nothing itself. A cycle runs when something asks for it: `POST /cycles` on the API (any program can call it as often as it likes), `python -m loom.core <bundle>`, or a scheduler such as launchd (see [Run on macOS](/loom-site/deploy/launchd/)). So with nothing turning cycles, no rule fires.

## Read them from an app

An app reads what fired with `GET /notifications?after=<id>&limit=<n>`, using the same token as every
other route. Each item carries its `id`, `rule`, `severity`, `text`, `ts`, `cycle_id` and `suppressed`,
in id order. Keep the last `id` you saw and pass it as `after` next time: you get each notification
exactly once, even if the server restarts, and Loom keeps no state per app. `GET /definition` lists each
rule's `when`, `cooldown` and `max_per_day`, so an app can show them.

## Channels

Loom ships protocols, not vendors:

| `transport` | Delivers |
|---|---|
| `stdout` | One line on standard output. |
| `webhook` | One HTTP POST of the notification as JSON to `target`. Reaches Slack, Discord, ntfy, WhatsApp bridges or your own server. |

A webhook may carry a `secret_ref`, sent as a bearer token. A rule that names no channel goes to the
default one.

Delivery to a phone is not built in yet. Today, point a `webhook` at a push service such as ntfy.
