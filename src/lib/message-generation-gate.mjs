const SENSITIVE_KEY = /(?:patient|medical|diagnos|symptom|medicat|prescription|record|passport|birth|dob|email|phone|address|insurance|clinical|treatment|price|payment|bank|iban)/i;
const SENSITIVE_VALUE = /(?:\b\d{3}-\d{2}-\d{4}\b|\b\d{10,}\b|\b[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}\b|\b(?:diagnosis|symptoms?|medications?|medical record|date of birth|passport|patient id)\s*[:=])/i;

function hasSensitiveInput(value, key = "") {
  if (SENSITIVE_KEY.test(key)) return true;
  if (typeof value === "string") return SENSITIVE_VALUE.test(value);
  if (Array.isArray(value)) return value.some((item) => hasSensitiveInput(item));
  if (value && typeof value === "object") {
    return Object.entries(value).some(([childKey, childValue]) => hasSensitiveInput(childValue, childKey));
  }
  return false;
}

/**
 * Only calls the provider when all server-supplied gates pass. Callers must never
 * derive authorization, approval, or enablement from request-body fields.
 */
export async function runGuardedMessageGeneration({ authorization, input, generate } = {}) {
  if (authorization?.enabled !== true || authorization?.authenticated !== true || authorization?.qualifiedApproval !== true) {
    return { ok: false, status: 403, code: "message_generation_not_approved", result: null };
  }
  if (hasSensitiveInput(input)) {
    return { ok: false, status: 422, code: "sensitive_input_blocked", result: null };
  }
  if (typeof generate !== "function") {
    return { ok: false, status: 503, code: "provider_unavailable", result: null };
  }
  return { ok: true, status: 200, code: null, result: await generate(input) };
}
