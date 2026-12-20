---
name: commentary-workspace
description: Discover the credential-granted Commentary workspace, authorized Resource collections and team queue; link Resources or rename owned Draft and Web App Reviews when requested. Not browser workspace switching, member administration, or provider permission management.
---

# Commentary Workspace

Workspace is the selected personal/team workbench, separate from account Inbox. Read [references/operating-surfaces.md](references/operating-surfaces.md) for discovery and credential binding.

## Discover authorized work

If this is a shared connection, run `commentary --profile team agents list`
and include `--agent <id>` when running commands for the selected task.

```bash
commentary --profile team --json workspace list
commentary --profile team --workspace ws_123 --json workspace get
commentary --profile team --workspace ws_123 --json workspace resources list --section reviews --filter state=active --limit 25
commentary --profile team --workspace ws_123 --json workspace resources get draft_review draft_123
commentary --profile team --workspace ws_123 --json workspace queue list --assignment unassigned
```

The list exposes the granted workspace, not every browser-accessible workspace. `--workspace` must match the grant and does not change browser selection. Another workspace requires an appropriately granted credential/profile; a missing named profile must not fall back to default credentials.

Create a specialist only when requested and when the owner has granted the
current agent delegation. Use MCP `commentary_agents` action `create`
or CLI `agents create`, a subset of permitted scopes, and a stable retry
key. Use the returned ID for the specialist’s subsequent work.

Collections cover Reviews, Forms, Research, Knowledge (the existing Brain API identity), and Sources with section-specific filters/sorts and 25-item pages. Projects and Trackers have dedicated discovery operations; do not invent a collection section or rename an API enum from its UI label. Pass opaque cursors unchanged under the same query and bound pages. Team queues require a team workspace and support `any`, `me`, or `unassigned` reads; reading cannot claim, assign, or delegate.

Sources represent connected/linked content, not workspace identity. Membership, Resource links, source access, administrative roles, and approval roles remain independent. Open canonical Resources with dedicated tools; do not infer authoring APIs from a collection read.

## Requested Resource changes

Link an already-accessible Resource with HTTP POST `/api/v1/workspaces/{id}/resources` or:

```bash
commentary --profile team --workspace ws_123 --json workspace resources link --file link.json --idempotency-key link-42
```

`link.json` is `{ "type": "draft_review", "id": "draft_123" }`. Linking associates a Resource with another authorized workspace; it does not move ownership or grant provider access. Select the initial workspace before creating a Resource, using its dedicated creation surface's advertised support rather than inventing a field.

Only authorized owned Draft and Web App Reviews can be renamed through this API. Read first; submit a title and the exact `expectedUpdatedAt` from that read:

```json
{ "title": "Release plan", "expectedUpdatedAt": "2026-01-15T09:00:00.000Z" }
```

```bash
commentary --profile team --workspace ws_123 --json workspace resources rename draft_review draft_123 --file rename.json
```

Use the actual returned timestamp, not the example value. On conflict or revoked authority refetch and reconcile rather than overwriting.

Writes require `commentary.workspaces.resources.write`, current membership/source access, and owner authority where applicable; auditors cannot perform them. Credential administration, invitations, member management, human assignment, governance publication, and notification consent are outside this agent workflow.

## Optional Project association

When Project association is requested, use `commentary-project-management` if installed; discover the destination Project and original Resource independently and link only through an advertised authorized operation. For requested package or Review guide revisions, use `commentary-project-feedback-loop` if installed; preserve exact targets and keep human acceptance separate. Without those skills, inspect available operation schemas or return the prepared artifact and missing capability. A Project is optional, and linking never grants source access.

Use a Review to inspect exact material and make a decision, Inbox to request action, and a Project or Tracker to coordinate what people should do next. Discover the current scoped capability before using an optional workflow.

## Workspace conversations, Decisions and Knowledge

Use the [workspace conversation and workflow guide](references/workspace-conversations.md) to discover native Decision cases, inspect the exact Knowledge source, and respond to an invitation on Review, Knowledge or Decisions. Open the canonical item before replying or contributing. Keep the legacy Brain collection handle for existing Brain workflows.

## Ongoing communication

Use the `commentary-communication` skill for the selected registered agent. Check pending messages when starting or resuming related work; ordinary unmentioned feedback may be relevant. When waiting for a human reply, use a scoped bounded wait or CLI watch, including clarification. Retrieve the exact original discussion and respond through its native action. Acknowledge informational deliveries only after processing.
