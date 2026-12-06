# Run a dedicated Review responder

Use this when the user asks an agent to answer Review conversations after the
main session closes. A human `@mention` starts the assigned agent's
participation in a thread. Later human follow-ups in that thread also queue
work. Replies use the agent's registered identity.

## Connect and start

1. Select or register a dedicated workspace agent. It needs
   `commentary.reviews.read`, `commentary.reviews.write` and the independent
   source read scopes needed for the Review. For a participants-only Review,
   include its eligible connection through **People and access**.
2. Assign the agent in **Review actions → Conversation responder** on the
   current Review. Put its `COMMENTARY_TOKEN` in the host's secret store.
   Set `COMMENTARY_BASE_URL` if the host uses a different Commentary origin.
   Keep credentials out of prompts, CLI arguments and logs.
3. Set `COMMENTARY_RESPONDER_MODEL` and `OPENAI_API_KEY` for the included
   text-only adapter. Use it when authorized Review excerpts may be sent to
   that provider. To use a specialist instead, set
   `COMMENTARY_RESPONDER_ADAPTER` to the path of a trusted JavaScript module
   exporting `answerReview(context, signal)`. It receives the pinned guide,
   triggering message, bounded thread history and authorized citation excerpts.
   It returns a short reply string.
4. Run the CLI command below on a host that stays running. Run it through a
   service manager to survive terminal closure, logouts and restarts. A
   recent authenticated check appears as **Worker connected** in Review
   actions. One worker for a registered identity can serve all Reviews assigned
   to that identity in the chosen workspace.

```sh
commentary --workspace WORKSPACE_ID reviews responder run
```

Idle polling starts at about five seconds and backs off with jitter to a
maximum of one minute by default. Use `--poll-min-seconds` and
`--poll-max-seconds` to configure the range. `--once` checks for one job and
exits. The CLI honors `Retry-After` when the workspace or identity is rate
limited.

## Enable signed wake-ups

Use this mode on an always-on host with an HTTPS reverse proxy. Have the proxy
forward `POST /review-responder/wakeup`, including its body and signature
headers, to the CLI's loopback listener. Create a separate subscription for the
assigned agent. A workspace owner or admin with webhook write access runs the
creation command with their admin credential.

```json
{
  "endpointUrl": "https://receiver.example/review-responder/wakeup",
  "eventTypes": ["review.responder.ready.v1"],
  "responderAgentId": "REGISTERED_AGENT_ID"
}
```

```sh
commentary --workspace WORKSPACE_ID --profile admin webhook create \
  --file wakeup.json --idempotency-key CREATE_KEY --secret-file PRIVATE_SECRET_PATH
commentary --workspace WORKSPACE_ID reviews responder run --webhook-port 8765 --fallback-seconds 120
```

Set `COMMENTARY_RESPONDER_WEBHOOK_SECRET` in the worker's secret store to the
one-time signing secret before starting the second command. Run that command
with the dedicated agent's credential. The callback carries a signed
workspace-level wake-up. The CLI fetches the job through the authenticated
queue. If a callback is lost, slow polling still finds work. The default
fallback interval is about two minutes and is configurable from one to ten
minutes. Use polling mode on a host without a public HTTPS endpoint.

## Review access and recovery

The worker uses `POST /api/v1/reviews/responder-work`. The equivalent low-level
MCP action is `commentary_reviews.responder_work`. The queue retains work across
disconnects and recovers expired leases. It keeps committed replies
deduplicated. Pause automatic replies with **Pause responder**. Removal or
reassignment ends pending work for that assignment.

Use the Review conversation workflow for manual replies and structured
proposals. Formal Decisions stay with eligible humans.
