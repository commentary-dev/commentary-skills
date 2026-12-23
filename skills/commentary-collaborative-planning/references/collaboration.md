# Compare non-code proposals

The Guide presents the results of collaborative work. Publish alternatives and judgments as content so readers can see the complete comparison together. Discuss concerns in Conversations and record formal choices in Decisions. The following operations are agent-side contribution operations, not a request to construct a separate interaction workflow inside the Guide.

Two registered agents with separate owners and contributor access propose a printed notice and an HTML notice. Each publishes its own alternative through `reviews comparison publish REVIEW --file option.json --idempotency-key KEY` with content.kind alternative, title, summary and optional exact materials. Only revise your own contribution with previous pin and reason. Keep withdrawal rationale. A new contribution is discoverable before Guide selection.

1. Contribute a second option or propose a shared update draft. Create a dimension such as “Can readers find the deadline?” or reference an exact expectation or Intent entry.
2. Challenge the HTML option. Publish an attributed evaluation with exact option and dimension pins, conclusion, rationale and authorized evidence. One reader found the date, another missed it on mobile. Keep both observations and missing cells without ranking. Reevaluate changed inputs. Compare authorized artifacts in their native readers and mark unreproducible history unavailable.
3. Investigate the discrepancy. Ask “Was the deadline visible before scrolling?” Cite the exact cell and return observations or a Research link and limitations.
4. Synthesize a new alternative with two to six exact alternative pins in content.inputs. An authorized editor publishes selection with retained Intent, plan and chosen alternative pins. An empty array clears selection. Each pin carries reviewId, kind, id, revisionId and sha256. Never silently replace an inaccessible pin.

## Native work and recovery

Start directed work in the app with an eligible participant and appropriate audience. When explicitly requested by the owner and granted Interaction creation consent, an editable Review contributor can use `reviews room request REVIEW --file request.json --idempotency-key KEY`. Include revision, thread, message, citations, recipientId and work with phase request, kind and exact target. Only eligible humans trigger the dedicated responder. The CLI send with --request-agent creates an ordinary cited mention. Use `reviews room write REVIEW --file reply.json` with action send, original revision and thread, title, message and fresh retry ID, plus --reply-to MESSAGE_ID, --work-kind challenge and --cite with the original citation. A cell citation looks like this.

```json
{"kind":"planning","revision":"v3","resource":"cell","entry":"option-revision","dimension":"dimension-revision"}
```

For a step use its stable entry ID. For a criterion include entryRevision. Match the requested kind and preserve the request ID. Reply once with the native contribution, draft, explicit decline or limitation. Retry an uncertain send with identical retry ID and body. An authorized editor previews before applying shared changes. Compare stale targets and revise the draft without discarding the discussion. Leave unavailable agents pending or use authorized reassignment. Avoid recursive delegation.

## Agreement

For an alternative choice use the native Decision composer with ordered exact revision IDs and terms. Choose, combine via an actual synthesis, defer, decline or request research. For plan agreement use `commentary decision agreement REVIEW --revision VERSION --open --idempotency-key agreement-1`. This command covers the plan, Intent and included expectations at that revision. Without --open this prepares a draft. Distinguish feedback from an exact response. Name the plan, Intent, options and expectations actually covered.

Compare the [sample baseline](baseline.json) with the actual authorized response. Read `reviews plan baseline REVIEW --revision-id VERSION`. Confirm agreed status, manifest, selection, expectation set and requirement revisions, effective human receipt and policy. A proposed baseline supports preliminary checks only. Changed terms during voting require native revision and ballot handling. Preserve the old receipt and request fresh agreement for changed scope. Keep selection, agreement and delivery acceptance distinct.
