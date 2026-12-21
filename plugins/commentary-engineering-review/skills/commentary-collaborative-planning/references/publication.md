# From a solo Draft to shared expectations

A user asks “Can readers find the cancellation date?” Put the proposed notice and that question in notice.md. With the authorized workspace and agent selected, check available commands and run only the requested writes.

```sh
commentary reviews plan check --write
commentary reviews create --title "Cancellation notice" --markdown notice.md --idempotency-key notice-1
```

The SDK operation `createReview` takes workspaceId, title and planningNarrative. This creates a private native Markdown Draft and Review. For existing material use its authorized exact targets instead. Save reviewHref, Review id, revisionId, manifestSha256, Draft target and ETag. Resume a partial commit by replaying identical input and key under the same identity. Include the original ETag for uncertain conditional writes. On conflict reread, compare, preserve the draft and use a fresh key for changed intent.

## Optional structure

Use `getReview` with revisionId, includePlan and includeIntent. Publish through `reviseReview` with exact targets, current If-Match and a new idempotency key. A structured plan needs title and narrative. Give steps stable IDs, titles and descriptions. Retain IDs across edits and moves, check dependencies for cycles and cite eligible owners without granting access. Pin materials by reviewVersionId and target, requirements by reviewVersionId, id, revisionId and sha256, Decisions by id, revision and version. Use stable Intent outcome and constraint IDs with previousRevisionId for edits.

Set plan.predecessor to the selected plan revision and explain plan.reason. Compare publications by ID with `reviews plan compare REVIEW --from OLD --revision-id NEW`. Report added, removed, reordered and changed steps and affected Decisions. Keep historical versions available. Track progress only if requested. A new plan contribution starts untracked. Read `reviews plan progress REVIEW --revision-id VERSION`, then use `reviews plan map REVIEW --revision-id VERSION --mapping-version NUMBER --step STEP --tracker TRACKER --record RECORD --idempotency-key KEY` to save an authorized existing record link. Use `track` to create a checklist and `unmap` to remove a link. A stale mapping requires a fresh read and changed intent requires a new key. Date current Tracker facts, respect Git authority and count only confirmed completion.

## Preserve criteria

Check Profile catalog access and permission to edit expectations separately from Review participation. Discover eligible published Profiles, questions, evidence guidance and reviewer recommendations. Preview the selected versions and local outcomes with `previewReviewExpectations`, then `saveReviewExpectations` with the same input, returned previewSha256, ETag and key. Use planning=true and current revisionId. When changed material clears expectations, supply priorReviewVersionId for the last exact set. This may differ from the agreed delivery baseline.

- New local items receive server IDs. Send the saved item id as priorId on **every** retained local criterion, including unchanged and moved ones. Resubmit text, method, evidenceGuidance, scope and support. Scope pins use reviewId, kind, id, revisionId and sha256 from the authorized selection.
- Account for removed optional items in withdrawals with priorId and rationale. Reject duplicate IDs and ambiguous legacy matches. Never pair by index or similar text. Compare previousRequirement and current requirement. A changed method, scope or origin needs fresh review of proof.
- Preserve all exact applications, policy and mandatory origins. When authoring a reusable Profile, pair stable criterionDetails IDs, methods and evidenceGuidance with acceptanceCriteria. Publish a new version explicitly. Preview adoption separately and use profileLineage with priorId, profileId, versionId, bindingId and Profile criterionId for proven links. Leave ambiguous items unresolved.

## One Guide, overlapping paths

Use purposeMarkdown or `reviews publish REVIEW --file revision.yaml --guide guide.md --etag ETAG --idempotency-key guide-1`. Replace identifiers with saved values. Each path can pair multiple comma-separated profileVersion and binding IDs in order, or omit both.

```md
<!-- commentary-review-guide:v1 -->

Review the cancellation notice.

<ReviewPath id="product" title="Product" sections="outcome,check" profileVersion="pv-p" binding="explicit:pv-p" />
<ReviewPath id="security" title="Security" sections="check" profileVersion="pv-s" binding="explicit:pv-s" />
<ReviewPath id="engineering" title="Engineering" sections="check,outcome" profileVersion="pv-e" binding="explicit:pv-e" />
<ReviewPath id="summary" title="Summary" sections="outcome" />

## Reader outcome {#outcome}

<ReviewIntent />

## Shared check {#check}

<ReviewPlan steps="inspect" />

<ReviewExpectation id="requirement-revision" />
```

Keep each section self-explanatory for a reader. Use plain-language path titles, concise introductions and one criterion per checkable outcome. Put related exact evidence near its claim or criterion. Share the same step and requirement revision across paths. Invite an eligible recipient using guidePath and the exact target. Use Profile scope only if the native response policy supports it. Otherwise retain whole-Review scope. Recommendations and paths grant no role, source access or approval authority. Offer Full guide and return from the original source to the same section. Resolve each source independently and omit denied metadata, identifiers and counts.
