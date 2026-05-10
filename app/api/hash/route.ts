import { createHash } from "crypto"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  const payload = await request.text()
  const digest = createHash("sha256").update(payload).digest("hex")

  return NextResponse.json({
    algorithm: "sha256",
    hash: `0x${digest}`,
  })
}
