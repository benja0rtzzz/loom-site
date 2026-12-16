---
title: Capabilities
description: Declare what an agent may do, bind it to code, and choose who approves it.
sidebar: { order: 3 }
---

A capability is an action the agent may take. The bundle declares it: its name, the shape of its params, its risk and who approves it. Your code implements it in a **handler**, which Loom calls only after the proposal has passed every check.

```yaml
capabilities:
  - method: send_warning
    risk: dangerous
    approval: human
    params_schema:
      type: object
      properties:
        message: { type: string }
      required: [message]
      additionalProperties: false
    handler: "budget_actions:send_warning"
    workspace: true
```

| Field | What it does |
|---|---|
| `method` | The name the model proposes. |
| `params_schema` | JSON Schema the params must match before anything runs. |
| `risk` | `read_only`, `mutating` or `dangerous`. `dangerous` allows only `human` or `deny`. |
| `approval` | `auto`, `parent`, `human` or `deny`. |
| `condition` | Optional CEL over measures, the proposal and the caller. |
| `handler` | `module:function` that implements it. Without one, every proposal is refused. |
| `workspace` | Give the handler a folder Loom made, instead of letting anyone choose a path. |
| `returns` | Optional JSON Schema for the result. |

The `handler` line points at the Python function that does the work. Writing one, and binding a tool from an MCP server instead, is covered in [Handlers](/loom-site/guides/handlers/).

## Conditions

Conditions read measures as `m.*`, the proposal as `action.*`, and the caller as `actor.*`:

```yaml
condition: "m.disk_pct_avg > 95 && action.params.confirm == true && actor.roles.exists(r, r == 'sre')"
```

See [Safety pipeline](/loom-site/concepts/safety-pipeline/) for the order these checks run in.
