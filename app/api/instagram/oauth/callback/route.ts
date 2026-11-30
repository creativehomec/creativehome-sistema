import { NextResponse, type NextRequest } from "next/server";
import { getCurrentSession } from "@/lib/session";
import { clientConnectToken, connectInstagramAccount, readInstagramState } from "@/lib/instagram";

const DESTINATION = "/admin/clientes/instagram";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const code = params.get("code");
  const state = readInstagramState(params.get("state"));
  const clientId = state?.clientId;
  // Estado "cliente" vem do link público e volta pra página dele, sem painel.
  const fromClient = state?.mode === "cliente";

  const session = await getCurrentSession();
  if (!fromClient && (!session || session.role === "client")) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  const destination =
    fromClient && clientId
      ? `/conectar-instagram/${clientConnectToken(clientId)}`
      : DESTINATION;
  const back = (query: string) =>
    NextResponse.redirect(new URL(`${destination}?${query}`, request.url));
  if (params.get("error") || !code) {
    return back(`ig_erro=${encodeURIComponent(params.get("error_description") ?? params.get("error") ?? "sem_codigo")}`);
  }
  if (!clientId) return back("ig_erro=estado_invalido");

  try {
    // O Instagram cola "#_" no fim do código; ele não faz parte.
    const username = await connectInstagramAccount(clientId, code.replace(/#_$/, ""), fromClient ? null : session!.userId);
    return back(`ig_conectado=${encodeURIComponent(username)}`);
  } catch (error) {
    console.error("[instagram oauth callback]", error);
    return back(`ig_erro=${encodeURIComponent(error instanceof Error ? error.message : "erro_desconhecido")}`);
  }
}
