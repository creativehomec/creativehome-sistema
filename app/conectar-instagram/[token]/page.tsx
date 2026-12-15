import { notFound } from "next/navigation";
import { getClientName, isInstagramConfigured, readClientConnectToken } from "@/lib/instagram";

export const dynamic = "force-dynamic";
export const metadata = { title: "Conectar Instagram", robots: { index: false } };

type Props = {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ ig_conectado?: string; ig_erro?: string }>;
};

export default async function ConectarInstagramPage({ params, searchParams }: Props) {
  const { token } = await params;
  const { ig_conectado, ig_erro } = await searchParams;
  const clientId = readClientConnectToken(decodeURIComponent(token));
  if (!clientId || !isInstagramConfigured()) notFound();
  const name = await getClientName(clientId);
  if (!name) notFound();

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-4 p-6">
      <h1 className="text-2xl font-semibold">Conectar o Instagram de {name}</h1>
      {ig_conectado ? (
        <p role="status" className="rounded-md bg-emerald-50 p-3 text-emerald-800">
          @{ig_conectado} conectado. Pronto, pode fechar esta página.
        </p>
      ) : (
        <p className="text-neutral-600">
          Entre com o Instagram da sua conta profissional (Empresa ou Criador) e autorize a
          publicação dos posts. Você não precisa dar a senha pra gente.
        </p>
      )}
      {ig_erro ? (
        <p role="alert" className="rounded-md bg-red-50 p-3 text-red-800">
          Não deu pra conectar: {ig_erro}
        </p>
      ) : null}
      {ig_conectado ? null : (
        <a
          href={`/api/instagram/oauth/cliente?t=${encodeURIComponent(token)}`}
          className="inline-flex min-h-11 items-center justify-center rounded-md bg-neutral-900 px-4 font-medium text-white hover:bg-neutral-700"
        >
          Conectar com o Instagram
        </a>
      )}
    </main>
  );
}
