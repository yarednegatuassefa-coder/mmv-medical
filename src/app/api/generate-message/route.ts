import { NextResponse } from "next/server";
import { runGuardedMessageGeneration } from "@/lib/message-generation-gate.mjs";

/**
 * Message generation stays disabled until authentication and qualified clinical
 * approval are integrated and independently verified on the server.
 */
export async function POST() {
  const outcome = await runGuardedMessageGeneration({
    authorization: {
      enabled: false,
      authenticated: false,
      qualifiedApproval: false,
    },
    input: null,
  });

  return NextResponse.json(
    { error: outcome.code },
    { status: outcome.status }
  );
}
