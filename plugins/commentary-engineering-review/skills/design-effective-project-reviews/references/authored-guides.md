# Author a guided Review

Put the story in one Review’s `purposeMarkdown` and pin the material by resource,
revision and SHA-256. Add a path for each distinct job a reviewer needs to do.
Paths may share sections. Give each path a descriptive subtitle of at most 72
characters. Prefer the reviewer’s goal over a page count.

```markdown
<!-- commentary-review-guide:v1 -->

Check that a duplicate request returns the original result.

<ReviewPath id="security" title="Security" subtitle="Check the workspace boundary and audit trail." sections="boundary,audit" />
<ReviewPath id="engineering" title="Engineering" subtitle="Inspect retry handling and the regression test." sections="retry,audit" />

## Workspace boundary {#boundary}

Explain why the workspace match is checked before writing.

## Retry behavior {#retry}

[Inspect the retry guard](review-material:draft_review/DRAFT_ID/DRAFT_REVISION?file=src%2Fretry.ts&line=17&end=22&surface=code)

## Observed behavior {#audit}

Summarize what the regression test observed and link back to [the boundary](review-section:boundary).

<ReviewEvidence id="REQUIREMENT_REVISION_ID" />
```

Replace the example with authorized exact identifiers. The evidence marker goes
on its own line in a named section. Use the exact requirement revision returned
for the Review. You can first create the Review and its expectations, then
publish its authored guide once those identifiers are available. Keep section
IDs stable. Use Markdown for the narrative and Mermaid where a diagram helps.
The product owns reading navigation, source inspection, feedback and Decisions.

Expectations & evidence is the complete review record. Write expectations and
review questions there, attach supported claims and evidence, and disclose what
was observed, reported or remains unresolved. A guide may surface a subset.
Use a published Review Profile version when it captures a stakeholder’s review
criteria. A Profile or reading path does not change anyone’s access.

Use Conversations for shared discussion and attach exact guide passages, record
entries, or source ranges. Use native comments for feedback that belongs on a
file or document. Request formal feedback or an exact human Decision through the
Review’s response request, optionally directing the recipient to a reading path.
Keep the returned revision, source digest, and response scope. Reconcile missing
or revoked sources with the author and preserve the original references.

## Optional interactive component

When the deployed contract includes `ReviewComponentPlacement`, publish the
client-only bundle using the exact package renderer publication workflow. Use
the returned publication ID and digest, exact package revision and declared
page anchor. Keep Tracker operations empty for an isolated Review component.
Author a standalone `commentary-component` fenced JSON declaration with `id`,
`title`, `publicationId`, `digest`, `packageId`, `packageRevisionId`, `anchorId`,
`fallback` and declared `operations`. Use `commentary reviews components
declaration --file placement.json` when the installed CLI exposes it. Include
a written fallback that conveys the important findings without the frame.

Use the regular native Guide revision or Decision alternative publication.
The optional SDK can read the permitted context, attach that context to the
native conversation or open an authorized native resource. Keep questions in
Conversations and human acceptance, decisions, evidence and Tracker writes in
their respective native controls. Do not place external scripts, remote network
requests, credentials or unrestricted URLs inside the component. Use the
ordinary written guide if the published component or current authority is
unavailable. Publishing a new bundle never changes a historical placement.
