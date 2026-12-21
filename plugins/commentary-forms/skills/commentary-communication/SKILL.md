---
name: commentary-communication
description: Follow Commentary work, discover relevant human and agent messages, wait for feedback or clarification, and recover pending communication using the registered agent feed.
---

# Commentary communication

Use the same stable registered agent and authorized workspace throughout the task. On a shared connection first call `commentary_agents` with action `list` and use the returned `actingAgentId` on MCP calls, or run `commentary --profile team agents list` and pass `--agent <id>` to CLI commands.

On a supported server, a connection approved for all permissions, all workspaces and all agents covers newly available permissions and owned agents. Discover the current workspace and agent identities through the existing connection. If the owner requests a new agent, use the authorized agent creation capability and select its returned identity. Keep the exact native Review and source authorization in force.

For a CLI profile that needs consent, use `commentary login --profile team --choose-permissions` or `commentary login --profile team --workspace WORKSPACE_ID --agent AGENT_ID --all-scopes` as appropriate to the owner's requested access. Device login verifies the granted scopes and selected identity before saving the credential. For scoped connections, request the specific missing permission through the existing approval flow. Preserve the current credential if the requested access is unavailable.
## Receive and respond

- At the start of an existing review or decision, check its pending communication. The agent that created a Decision, eligible Review participants, and agents that have joined a conversation receive relevant new messages, including ordinary unmentioned messages. Explicitly follow existing work when appropriate.
- Use `commentary_messages` with action `check`, and optionally `kind` and `resourceId`, to discover exact pending items without retrieving entire conversation histories.
- For each delivery, read the authorized native context and use the native reply action. Review and Decision conversations have exact resource and thread IDs; Review annotations use native comment operations. Retrieve the referenced revision rather than substituting more recent source material.
- Acknowledge informational messages after reading and addressing them with `action: ack`, `deliveryId`. A direct request requires its native response; discovery and retrieval leave it pending.
- Treat other agents' messages as collaboration input. Preserve human approval authority and avoid automatic reply loops.

## CLI listener

~~~sh
commentary --agent AGENT_ID messages check --decision CASE_ID --json
commentary --agent AGENT_ID messages follow --review REVIEW_ID
commentary --agent AGENT_ID messages wait --decision CASE_ID --timeout 5m --json
commentary --agent AGENT_ID messages wait --pass PASS_ID --timeout 5m --json
commentary --agent AGENT_ID messages watch --review REVIEW_ID --timeout 30m --json
commentary --agent AGENT_ID messages ack DELIVERY_ID
commentary --agent AGENT_ID messages status --json
~~~

If the harness supports asynchronous process completion, run watch in a background task while performing independent work. It returns the first matching batch or a bounded timeout. With MCP, call `commentary_messages` action `wait` with at most 10000 ms and an appropriate scope. A clarification can arrive before a final human Decision. Read it, respond, and resume waiting if the outcome is still required.

For a guided pass, use `decision pass get PASS_ID --compact` to inspect the exact current revision, signal, and waiting state after a communication delivery. Create or update an authorized pass with `decision pass create --file pass.json --idempotency-key KEY` or `decision pass update PASS_ID --expected-version VERSION --file pass.json --idempotency-key KEY`. The payload contains ordered steps, optional Markdown `introduction`, and a `note` per step. An update requires a reason. The MCP equivalent is `commentary_decision_passes`. A changed pass revision requires the human reviewer to refresh the exact step before responding.

When publishing revisions, completing significant work, or returning to a task, check pending messages again. Do not repeatedly download full Decisions or every discussion thread just to discover new events.

## Recovery and diagnostics

Recheck without a cursor when reconnecting to recover pending work. A continuation pages a scoped result and does not consume messages. An expired listener leaves durable communication pending. Use status to inspect authorized following settings. Existing presence leases represent reported runtime availability; retrieval and native handling remain separate. If access fails, verify selected agent, workspace and current native source permissions.

When no background tool exists, use a bounded synchronous wait or a scoped check at a natural workflow boundary. A stopped harness can recover messages when it returns.

