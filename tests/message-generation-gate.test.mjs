import test from "node:test";
import assert from "node:assert/strict";
import { runGuardedMessageGeneration } from "../src/lib/message-generation-gate.mjs";

const approvedServerAuthorization = Object.freeze({
  enabled: true,
  authenticated: true,
  qualifiedApproval: true,
});

test("unauthorized message generation never calls the provider", async () => {
  let providerCalls = 0;
  const result = await runGuardedMessageGeneration({
    authorization: { enabled: true, authenticated: false, qualifiedApproval: true },
    input: { scenarioId: "SYN-UNAUTHORIZED" },
    generate: async () => { providerCalls += 1; },
  });

  assert.deepEqual(result, { ok: false, status: 403, code: "message_generation_not_approved", result: null });
  assert.equal(providerCalls, 0);
});

test("synthetic sentinel containing a medical-record field never reaches the provider", async () => {
  let providerCalls = 0;
  const result = await runGuardedMessageGeneration({
    authorization: approvedServerAuthorization,
    input: { scenarioId: "SYN-SENSITIVE", medicalRecord: "SENTINEL-PHI-DO-NOT-SEND" },
    generate: async () => { providerCalls += 1; },
  });

  assert.deepEqual(result, { ok: false, status: 422, code: "sensitive_input_blocked", result: null });
  assert.equal(providerCalls, 0);
});

test("synthetic contact and health-data sentinels in values never reach the provider", async () => {
  for (const input of [
    { scenarioId: "SYN-EMAIL", notes: "sentinel.person@example.invalid" },
    { scenarioId: "SYN-CLINICAL", notes: "diagnosis: SENTINEL-CONDITION" },
  ]) {
    let providerCalls = 0;
    const result = await runGuardedMessageGeneration({
      authorization: approvedServerAuthorization,
      input,
      generate: async () => { providerCalls += 1; },
    });
    assert.deepEqual(result, { ok: false, status: 422, code: "sensitive_input_blocked", result: null });
    assert.equal(providerCalls, 0);
  }
});

test("missing qualified approval and missing provider both fail closed", async () => {
  const unauthorized = await runGuardedMessageGeneration({
    authorization: { enabled: true, authenticated: true, qualifiedApproval: false },
    input: { scenarioId: "SYN-NO-APPROVAL" },
    generate: async () => "must not run",
  });
  const unavailable = await runGuardedMessageGeneration({
    authorization: approvedServerAuthorization,
    input: { scenarioId: "SYN-NO-PROVIDER" },
  });

  assert.deepEqual(unauthorized, { ok: false, status: 403, code: "message_generation_not_approved", result: null });
  assert.deepEqual(unavailable, { ok: false, status: 503, code: "provider_unavailable", result: null });
});
