import { fail, ok, type ApiResponse } from "@/lib/api/response";

export type GcfRequestPayload = Record<string, unknown>;

export async function callGcfJson<T>(
  params: {
    endpoint: string; // e.g. "intelligence/ziwei"
    payload: GcfRequestPayload;
  }
): Promise<ApiResponse<T>> {
  const baseUrl = process.env.GCF_BASE_URL;
  if (!baseUrl) {
    return ok({} as T);
  }

  try {
    const res = await fetch(`${baseUrl.replace(/\/$/, "")}/${params.endpoint}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(params.payload)
    });

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      return fail({
        code: "GCF_ERROR",
        message: `GCF ${params.endpoint} failed`,
        details: text
      });
    }

    const json = (await res.json()) as T;
    return ok(json);
  } catch (e) {
    return fail({
      code: "GCF_NETWORK_ERROR",
      message: e instanceof Error ? e.message : "Unknown network error"
    });
  }
}

