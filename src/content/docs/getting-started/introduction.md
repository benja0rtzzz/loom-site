---
title: Introduction
description: What Loom is, and the one rule it is built around.
sidebar: { order: 1 }
---

Loom is a framework for agents that take real actions. It is built around one rule:

> **The model proposes; deterministic code disposes.**

Most agent work needs no model: fetching data, normalizing it, checking goals and permissions,
recording what happened. Loom does all of that in plain code, and asks the model only for judgment,
when a goal is off target or a customer is waiting for an answer.

## How it fits together

Loom has four seams, each behind an open protocol:

| Seam | What it does |
|---|---|
| **Adapters** | Bring data in and normalize it into *observations*: files, Singer taps, or records pushed over the API. |
| **Core** | Turns a *cycle*: refreshes measures, evaluates the goal, and asks the model for a proposal when needed. |
| **Bundles** | One YAML file that declares an agent. The core has no domain logic; the bundle is the agent. |
| **Agent API** | A headless JSON API: status, reads, approvals, chat and a live stream. Apps are its clients. |

Between the model and the world sits the [safety pipeline](/loom-site/concepts/safety-pipeline/):
every proposal is validated, gated, and only then executed.

## What Loom is not

- **Not a workflow builder.** There is no drag-and-drop canvas. Reasoning toward a goal is the spine,
  and everything else is configuration.
- **Not tied to a vendor.** Inference is OpenAI-compatible or a local model, and data comes in through
  the Singer protocol. Swap either by changing the bundle.
- **Not a scheduler.** Loom turns a cycle when something asks it to: `launchd`, a chat turn, or an
  API call.

## Next

- [Installation](/loom-site/getting-started/installation/) sets up Loom and a model.
- [Quickstart](/loom-site/getting-started/quickstart/) builds a first agent in one file.
