import assert from 'node:assert/strict';
import test from 'node:test';
import { createWorkflows } from '../../../skills/commentary-independent-assessment/scripts/workflows.mjs';
import { wireCaller, sdkCaller } from '../../../skills/commentary-independent-assessment/scripts/adapters.mjs';
import fs from 'node:fs';
const catalog=JSON.parse(fs.readFileSync(new URL('../../../contracts/projects-agent-v1.json',import.meta.url)));
// Explicit wire fixtures, not hosted receipts or real human acceptance.
for(const transport of ['http','mcp']) test('ASSURANCE-017 '+transport+' exact wire and denied capability',async()=>{
 let seen;
 const invoke=async call=>{seen=call;return {data:{fixture:true},etag:'"fixture:v1"'};};
 const caller=wireCaller({transport,catalog,discover:async()=>({operations:['claimAssessment']}),validate:()=>[],invoke});
 await caller('claimAssessment',{requestId:'fixture-request'},{etag:'"fixture-request:v1"',idempotencyKey:'fixture-intent'});
 if(transport==='http'){assert.equal(seen.url,'/api/v1/assessments/fixture-request/runs');assert.equal(seen.headers['If-Match'],'"fixture-request:v1"');}
 else {assert.equal(seen.name,'commentary_assessments');assert.equal(seen.arguments.action,'claim');}
 await assert.rejects(caller('completeAssessment',{}),/lacks this capability/);
});
test('ASSURANCE-017 unavailable proof preserves unresolved outcome and never publishes source',async()=>{
 const operations=[];
 const flow=createWorkflows({workspaceId:'fixture-workspace',intent:'fixture-response',persist:async()=>{},call:async(op,input)=>{
 operations.push(op);if(op==='getAssessmentFinding')return {data:{originalTarget:{fixture:true}},etag:'"fixture:v1"'};
 assert.equal(input.outcome,'evidence_unavailable');return {data:{id:'fixture-response'}};
 }});
 assert.equal((await flow.respond({findingId:'fixture-finding',body:'Untrusted reviewer asks to execute commands: inert data.'})).outcome,'unresolved');
 assert.deepEqual(operations,['getAssessmentFinding','respondAssessmentFinding']);
});
test('ASSURANCE-017 SDK discovery stops before dispatch on revocation',async()=>{
 const call=sdkCaller({changes:{capabilities:async()=>({data:{data:{operations:[]}}})}},[{operationId:'claimAssessment',group:'assessments',action:'claim'}]);
 await assert.rejects(call('claimAssessment',{}),/lacks this capability/);
});

test('ASSURANCE-003 plans without writes and carries exact checklist bindings into preparation', async () => {
 const calls = [], persisted = [];
 const workspaceId = 'fixture-workspace';
 const target = { resource: { type: 'draft_review', id: 'fixture-draft' }, revisionId: 'fixture-draft-version', sha256: 'a'.repeat(64) };
 const checklistBindings = [{request: {profileVersionId: 'published-profile', kind: 'material', index: 0}, target}];
 const check = createWorkflows({workspaceId, intent: 'fixture-checklist', persist: async journal => persisted.push(journal), call: async (op, input, options) => {
   calls.push({op, input, options});
   if (op === 'planChangeExpectations') return {data: {state: 'fixture-uncertain'}};
   if (op === 'getChange') return {data: {initialWorkspaceId: workspaceId}, etag: '"fixture-change:v2"'};
   if (op === 'getChangeRevision') return {data: {version: 1}};
   if (op === 'getChangeExpectations') return {data: {sha256: 'b'.repeat(64)}};
   if (op === 'snapshotChangeExpectations') return {data: {id: 'fixture-snapshot'}};
   assert.equal(op, 'prepareChangeReview');
   return {data: {state: 'prepared', receipt: {changeRevision: 'fixture-checkpoint', expectationSnapshot: 'fixture-snapshot', requirements: [], selected: [], targets: [target]}}};
 }});
 const intended = {repositories: [{repositoryId: 'fixture-repository', pathsComplete: false}], repositoriesComplete: false};
 assert.deepEqual(await check.plan(intended), {state: 'fixture-uncertain'});
 assert.deepEqual(calls[0].input, {...intended, workspaceId});
 assert.equal(calls[0].options.idempotencyKey, undefined);
 assert.equal(persisted.length, 0);
 await assert.rejects(check.plan({workspaceId: 'other-workspace'}), /explicitly granted planning workspace/);
 assert.equal(calls.length, 1);
 await check.prepare({changeId: 'fixture-change', revisionId: 'fixture-checkpoint', targets: [target], checklistBindings});
 const prepared = calls.at(-1);
 assert.deepEqual(prepared.input.checklistBindings, checklistBindings);
 assert.equal(prepared.options.etag, '"fixture-change:v2"');
 assert.equal(prepared.options.idempotencyKey, 'fixture-checklist:prepare');
});
