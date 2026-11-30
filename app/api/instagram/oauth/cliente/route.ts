import { NextResponse, type NextRequest } from "next/server";
import { buildInstagramAuthUrl, readClientConnectToken } from "@/lib/instagram";

/** Público: o cliente chega pelo link assinado e segue pro login do Instagram. */
export async function GET(request: NextRequest) {
  const clientId = readClientConnectToken(request.nextUrl.searchParams.get("t") ?? "");
  if (!clientId) return new NextResponse("Link inválido.", { status: 404 });
  return NextResponse.redirect(buildInstagramAuthUrl(clientId, "cliente"));
}
