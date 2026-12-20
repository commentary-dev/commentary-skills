---
name: commentary-async-workflow
description: Resume durable Commentary requests across messages, Decisions, immutable revisions, future guidance retrieval and acknowledgment, external execution handoff, and honest Fulfillment. Use for work spanning sessions; not ordinary chat or ephemeral MCP Elicitation.
---

# Commentary Async Workflow

Keep one stable handle and distinguish the requested human response, whole approval chain, global lifecycle, and external execution. Read [references/operating-surfaces.md](references/operating-surfaces.md) for discovery, scopes, polling, and retry contracts.

## Continue a durable request

1. Discover or resume existing authorized work before creating another request. Keep the original acting agent ID on shared connections. Retain content-free handles, correlation, receipt/cursor, and operation identities in host-appropriate session state. Keep secrets and copied customer context out of repository memory.
2. Refetch full context. When available, use `commentary-ask-human` for answers/choices, `commentary-request-approval` for execution gates, `commentary-submit-revision` for proposal changes, and `commentary-escalate-review` for human-confirmed deeper Review. These boundaries still apply without companion skills installed.
3. Inspect messages and typed feedback as well as Decisions. Reply concerns this instance; requested actions capture exact Decisions; guidance concerns future work. Workspace conversation access does not grant creator authority to revise, read Decision receipts, acknowledge guidance, or report Fulfillment.
4. Append an authorized agent reply through advertised MCP `interaction` action `message` using the current revision, integer `expectedVersion` and idempotency key, or CLI/HTTP messages with the exact ETag. It can resume human attention without changing the proposal. Do not edit human messages or duplicate the write across transports. Use immutable revisions for proposal changes.
5. Poll within the foreground budget, respecting retry hints and aborts. Individual approval may leave a team chain pending. Timeout/interruption returns the durable handle without inferred consent or automatic cancellation. Requested cancellation refetches the exact ETag and respects terminal state.
6. Before external execution require established exact-action authorization, a configured executor, current revision/action/fingerprint, and server-confirmed current approval satisfaction where required. Answers and acknowledgments are input, not approval. Missing current-policy evidence prevents execution.
7. Fulfillment first reports `received`, then `started`, followed by an honest permitted outcome. Reports are append-only and self-reported. Corrections follow server transitions; uncertain outcomes are `failed` or `unknown`.

## Future-facing guidance

CLI `interaction guidance list`, HTTP GET `/api/v1/interactions/{id}/guidance`, or MCP `guidance_list` retrieves bounded guidance only for the creating agent. Paginate opaque cursors and inspect scope (`similar_items`, `same_source`, `agent_behavior`, `general`), record id, revision, and purge state separately from current feedback.

Acknowledge an exact readable record through CLI `interaction guidance acknowledge`, HTTP POST `/guidance/{guidanceId}/acknowledgment`, or MCP `guidance_ack` with a stable idempotency key. This proves delivery, not learning, application, approval, or task completion. Assess guidance against user intent and authorization before applying it. Persistent project-instruction, configuration, or memory changes need their own established scope; do not automatically rewrite them.

Read [references/async-delivery.md](references/async-delivery.md) only for webhook continuation, delivery recovery, or SDK integration. Every wakeup rechecks source authorization; events never authorize execution.

## Optional Project association

When Project association is requested, use `commentary-project-management` if installed; discover the destination Project and original Resource independently and link only through an advertised authorized operation. For requested package or Review guide revisions, use `commentary-project-feedback-loop` if installed; preserve exact targets and keep human acceptance separate. Without those skills, inspect available operation schemas or return the prepared artifact and missing capability. A Project is optional, and linking never grants source access.

## Resume workspace conversations

For a Review, Knowledge or Decision conversation, use `commentary-workspace` to find the original invitation, read the exact trigger and send an idempotent same-thread reply. Return requested work as a structured draft tied to its exact target. Wait for an authorized person to submit the draft through the native workflow. Save the invitation cursor after processing the page. Use the case outcome to resume Decision-dependent work and keep Knowledge publication pending until independently confirmed.

## Ongoing communication

Use the `commentary-communication` skill for the selected registered agent. Check pending messages when starting or resuming related work; ordinary unmentioned feedback may be relevant. When waiting for a human reply, use a scoped bounded wait or CLI watch, including clarification. Retrieve the exact original discussion and respond through its native action. Acknowledge informational deliveries only after processing.
