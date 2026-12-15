import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/lib/supabase/server", () => ({ getSupabaseServerClient: () => ({}) }));
vi.mock("@/lib/googleDrive", () => ({}));
process.env.INSTAGRAM_APP_ID = "1";
process.env.INSTAGRAM_APP_SECRET = "segredo";
process.env.INSTAGRAM_REDIRECT_URI = "https://x.test/api/instagram/oauth/callback";

describe("links assinados do Instagram", () => {
  it("aceita o token do cliente e rejeita adulterado", async () => {
    const { clientConnectToken, readClientConnectToken } = await import("@/lib/instagram");
    const t = clientConnectToken("abc");
    expect(readClientConnectToken(t)).toBe("abc");
    expect(readClientConnectToken(t.replace("abc", "xyz"))).toBeNull();
  });
  it("state do cliente não vale como state da equipe", async () => {
    const { buildInstagramAuthUrl, readInstagramState } = await import("@/lib/instagram");
    const state = new URL(buildInstagramAuthUrl("abc", "cliente")).searchParams.get("state");
    expect(readInstagramState(state)).toEqual({ clientId: "abc", mode: "cliente" });
    expect(readInstagramState(state!.replace(".cliente.", ".equipe."))).toBeNull();
  });
});
