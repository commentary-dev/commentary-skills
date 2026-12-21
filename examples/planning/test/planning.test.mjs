import assert from "node:assert/strict";
import test from "node:test";
import { readCatalogs, readText } from "../../../scripts/lib.mjs";
import { createWorkflows } from "../../../skills/commentary-independent-assessment/scripts/workflows.mjs";

const name = "commentary-collaborative-planning";
const root = "skills/" + name + "/";
const reference = file => readText(root + "references/" + file);
const examples = JSON.parse(reference("notice.json"));
const input = key => examples[key].input;
const baseline = JSON.parse(reference("baseline.json"));
const coverage = JSON.parse(reference("coverage.json"));
const contract = JSON.parse(readText("contracts/projects-agent-v1.json"));
const definitions = contract.schemas.$defs;

// Check the JSON Schema constructs used by the portable fixtures, offline.
function matches(s, value) {
  if (s.$ref) return matches(definitions[s.$ref.split("/").at(-1)], value);
  if ("const" in s && s.const !== value) return false;
  if (s.enum && !s.enum.includes(value)) return false;
  if (s.oneOf && s.oneOf.filter(branch => matches(branch, value)).length !== 1) return false;
  if (s.anyOf && !s.anyOf.some(branch => matches(branch, value))) return false;
  if (s.allOf && !s.allOf.every(branch => matches(branch, value))) return false;
  if (s.not && matches(s.not, value)) return false;
  if (s.if && matches(s.if, value) && s.then && !matches(s.then, value)) return false;
  const type = Array.isArray(value) ? "array" : value === null ? "null" :
    Number.isInteger(value) ? "integer" : typeof value;
  if (s.type && s.type !== type) return false;
  if (type === "object") {
    if (s.required?.some(key => !Object.hasOwn(value, key))) return false;
    return Object.entries(value).every(([key, item]) =>
      Object.hasOwn(s.properties ?? {}, key) ? matches(s.properties[key], item) : s.additionalProperties !== false);
  }
  if (type === "array") return !(value.length < s.minItems || value.length > s.maxItems) &&
    (!s.items || value.every(item => matches(s.items, item)));
  if (type === "string") return !(value.length < s.minLength || value.length > s.maxLength) &&
    (!s.pattern || new RegExp(s.pattern, "u").test(value));
  return !(value < s.minimum || value > s.maximum);
}

test("portable operation inputs and focused coverage match the public contract", () => {
  for (const [key, example] of Object.entries(examples)) {
    const op = contract.operations.find(op => op.operationId === example.operation);
    assert.ok(op && matches(definitions[op.inputSchema], example.input), key);
  }
  assert.ok(matches(definitions.ReviewBaseline, baseline));
  assert.ok(matches(definitions.DeliveryCoverage, coverage));
  assert.equal(examples.solo.operation, "createReview");
  assert.deepEqual(Object.keys(input("solo")).sort(), ["planningNarrative", "title", "workspaceId"]);
  assert.ok(input("solo").planningNarrative.trim());
  assert.ok(!matches(definitions.createReviewInput, { ...input("solo"), projectId: "unexpected" }));
});

test("account for each prior ID once through reorder, scoped change, insertion and withdrawal", () => {
  const before = ["plain", "date", "color", "privacy"];
  const edit = input("changes");
  assert.equal(edit.priorReviewVersionId, input("revision").plan.predecessor);
  assert.equal(edit.planning, true);
  assert.deepEqual(edit.items.map(item => item.priorId), ["date", undefined, "plain"]);
  assert.deepEqual([...edit.items, ...edit.withdrawals, ...edit.profileLineage]
    .map(item => item.priorId).filter(Boolean).sort(), before.sort());
  assert.ok(edit.withdrawals[0].rationale.trim());
  const changed = edit.items[0];
  assert.notEqual(changed.method, "Inspect paper proof.");
  assert.equal(changed.scope[0].revisionId, edit.revisionId);
  assert.equal(changed.scope[0].id, input("revision").plan.steps[0].id);
  assert.ok(!matches(definitions.ReviewExpectationDraft.properties.items.items, { ...changed, id: "guessed" }));
});

test("shared paths pair exact applied origins without granting source or response rights", () => {
  const guide = reference("publication.md");
  const origin = input("changes").profileLineage[0];
  assert.ok(guide.includes(`profileVersion="${origin.versionId}" binding="${origin.bindingId}"`));
  for (const title of ["Product", "Security", "Engineering"]) {
    assert.match(guide, new RegExp('title="' + title + '" sections="[^"]*check'));
  }
  assert.match(guide, /grant no role, source access or approval authority/);
  assert.match(guide, /omit denied metadata, identifiers and counts/);
  assert.match(reference("verification.md"), /unknown during planning.*confirmed delivery facts/);
  assert.equal(input("focused").coverage.profileVersionId, origin.versionId);
  assert.deepEqual(input("complete").coverage, { baselineRevisionId: "v3", limit: 20 });
});

test("native work reply keeps the request, target and retry identity through reconnect", () => {
  const reply = input("reply");
  assert.equal(reply.work.requestId, "request-1");
  assert.equal(reply.thread, "discussion");
  assert.deepEqual(reply.work.target, reply.citations[0]);
  assert.equal(reply.work.target.entry, input("challenge").content.option.revisionId);
  assert.equal(reply.work.target.dimension, input("challenge").content.dimension.revisionId);
  assert.ok(input("synthesis").content.inputs.some(pin => pin.revisionId === reply.work.target.entry));
  assert.match(reference("collaboration.md"), /identical retry ID and body/);
  const skill = readText(root + "SKILL.md");
  assert.match(skill, /commentary-communication.*bounded wait.*Reconnect without a cursor/s);
  assert.match(skill, /Ack informational deliveries only after handling.*direct request stays pending until its native response/);
});

test("agreement requires exact current human terms and remains separate from failed delivery", () => {
  assert.match(reference("collaboration.md"), /manifest, selection, expectation set and requirement revisions, effective human receipt/);
  assert.match(reference("collaboration.md"), /Changed terms during voting require native revision and ballot handling/);
  assert.equal(input("delivery").deliveryBaselineRevisionId, coverage.baselineRevisionId);
  assert.equal(coverage.agreement, "agreed");
  assert.equal(coverage.baselineRevisionId, baseline.revisionId);
  assert.equal(baseline.decision.id, baseline.receipt.decisionId);
  assert.equal(baseline.decision.revision, baseline.receipt.revision);
  assert.deepEqual(coverage.agreementReceiptIds, baseline.receipt.ids);
  assert.deepEqual(coverage.rows[0].original.requirement, baseline.expectations.items[0].requirement);
  assert.notEqual(coverage.rows[0].current.requirement.revisionId, coverage.rows[0].original.requirement.revisionId);
  assert.equal(coverage.rows[0].current.requirement.revisionId, input("failure").relations[0].revisionId);
  assert.ok(coverage.agreementReceiptIds.length);
  assert.equal(coverage.acceptance, "unrecorded");
  assert.deepEqual(coverage.receiptIds, []);
  assert.deepEqual(coverage.rows[0].records.map(r => [r.provenance, r.result]),
    [["reported", "passed"], ["observed", "failed"]]);
  assert.equal(input("failure").result, "failed");
  assert.deepEqual(input("failure").targets, input("delivery").targets);
  const result = input("result").submission;
  assert.equal(result.outcome, "findings");
  assert.deepEqual(result.coverage.criteria, [{ id: "privacy", state: "failed" }]);
  assert.match(result.coverage.limitations, /Product.*missing/);
  assert.equal(result.coverage.requirementRevisionIds[0], input("failure").relations[0].revisionId);
});

test("agent requests preserve exact selection across remediation and omit it for ordinary work", async () => {
  const focused = input("assessment");
  const revised = input("reassessment");
  assert.notEqual(focused.revisionId, revised.revisionId);
  assert.deepEqual(revised.selection, focused.selection);
  assert.equal(focused.selection.baselineRevisionId, coverage.baselineRevisionId);
  assert.deepEqual(focused.selection.criterionIds, coverage.rows.map(row => row.id));
  assert.equal(focused.selection.bindingId, coverage.profiles[0].application.bindingId);
  assert.match(reference("verification.md"), /same owner is insufficient/);
  const { selection, ...ordinary } = focused;
  for (const request of [focused, revised, ordinary]) {
    const workflow = createWorkflows({
      workspaceId: "w", intent: "example", persist: async () => {},
      call: async (op, body) => {
        if (op === "getReview") return { data: { workspaceId: "w", revisionId: request.revisionId }, etag: '"current"' };
        assert.equal(op, "requestReviewAgentAssessment");
        return { data: body };
      },
    });
    assert.deepEqual(await workflow.requestAgent(request), request);
  }
});

test("both Review bundles include planning and shared communication on all plugin targets", () => {
  const { plugins, skills } = readCatalogs();
  assert.ok(skills.find(skill => skill.name === name).targets.includes("openclaw"));
  for (const bundle of ["commentary-review", "commentary-engineering-review"]) {
    const plugin = plugins.find(plugin => plugin.name === bundle);
    assert.ok(plugin.skills.includes(name) && plugin.skills.includes("commentary-communication"));
    assert.deepEqual([...plugin.targets].sort(), ["claude-code", "codex", "copilot"]);
  }
});
