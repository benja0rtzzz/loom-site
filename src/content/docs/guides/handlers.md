---
title: Handlers
description: The code that runs a capability once Loom has approved it.
sidebar: { order: 4 }
---

A handler is the function that carries out a capability. The model proposes an action; Loom validates the params against `params_schema`, applies the policy and approval, and only then calls the handler. A handler never sees a proposal that failed a check. Handlers are how an agent acts. Data coming *in* is a different thing: see [Data sources](/loom-site/guides/data-sources/).

## Binding a handler

`handler: "module:function"` names an importable module and a function in it. Loom imports it when the bundle loads, so a typo or a missing module fails at load, before any model runs. A capability with no handler refuses every proposal.

## Writing one

Loom calls the function with the validated params as keyword arguments. It may be a plain function or an `async def`. It returns something JSON-serializable, which is recorded as the action's outcome in the audit ledger. An exception counts as a failed action: it is recorded too, and the model sees the failure.

The example below writes a warning into a folder Loom made:

```python title="budget_actions.py"
from pathlib import Path


def send_warning(*, message: str, workspace: Path) -> dict:
    target = workspace / "warning.txt"
    target.write_text(message)
    return {"path": str(target)}
```

It is bound with this line in the capability, where `workspace: true` asks Loom for the folder:

```yaml
handler: "budget_actions:send_warning"
workspace: true
```

## The workspace folder

With `workspace: true`, Loom passes `workspace=<Path>`, a folder it creates for this capability inside the store's data folder, so the model never picks a path. The function must take a `workspace` keyword argument.

:::caution
A handler is your own code and can open any path its process can. The workspace keeps the model from choosing paths. It doesn't confine your code, so keep the handler narrow.
:::

## Tools from an MCP server

A capability can bind a tool that an MCP server already offers, so nothing is rebuilt. Your module declares the server, and the handler line names one of its tools:

```python title="my_tools.py"
from loom.tools.mcp import McpServer

fs = McpServer(("mcp-server-filesystem", "{workspace}"))
```

```yaml
handler: "my_tools:fs.read_text_file"
workspace: true
```

Loom asks the server what tools it offers when the bundle loads, and refuses a tool it doesn't have. Each call starts its own server process, confined to the workspace folder, and stops it when the call ends. The result is `{"text": ..., "truncated": ...}`.

## See also

- [Capabilities](/loom-site/guides/capabilities/)
- [Safety pipeline](/loom-site/concepts/safety-pipeline/)
