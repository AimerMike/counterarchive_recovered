import { NextResponse } from "next/server"

export async function POST(request: Request) {
  const payload = await request.json().catch(() => ({}))

  return NextResponse.json({
    ok: true,
    mode: "recovered-demo-agent",
    input: payload,
    result: {
      category: "Other",
      tags: ["needs-review", "semantic-structure", "counter-memory"],
      note:
        "Demo agent only. Production should run PII review, category classification, hash generation, and human moderation before publishing.",
    },
  })
}
