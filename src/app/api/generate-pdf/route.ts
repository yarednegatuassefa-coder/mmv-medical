import { NextResponse } from "next/server";

/**
 * Treatment-plan PDFs remain unavailable until qualified clinical review and
 * explicit server-side approval are implemented for each document.
 */
export async function POST() {
  return NextResponse.json(
    { error: "treatment_plan_pdf_requires_qualified_approval" },
    { status: 403 }
  );
}
