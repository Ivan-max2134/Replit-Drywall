export interface FormanAILeadPayload {
  source: string;
  leadType: string;
  submissionId: number;
  submittedAt: string;
  contact: {
    name: string;
    phone: string;
    email: string;
    address?: string;
    city?: string;
  };
  project: {
    type?: string;
    description?: string;
    timeline?: string;
  };
  meta: {
    contactMethod?: string;
    referralSource?: string;
  };
  notes: string;
}

const TIMEOUT_MS = 5_000;

export async function sendLeadToFormanAI(
  payload: FormanAILeadPayload,
): Promise<{ success: boolean }> {
  const webhookUrl = process.env["FORMANAI_WEBHOOK_URL"];
  const webhookSecret = process.env["FORMANAI_WEBHOOK_SECRET"];

  if (!webhookUrl || !webhookSecret) {
    console.warn(
      "[FormanAI] FORMANAI_WEBHOOK_URL or FORMANAI_WEBHOOK_SECRET not set — skipping CRM send.",
    );
    return { success: false };
  }

  if (!webhookUrl.startsWith("https://")) {
    console.warn(
      "[FormanAI] FORMANAI_WEBHOOK_URL must start with https:// — refusing to send credentials over plaintext.",
    );
    return { success: false };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${webhookSecret}`,
        "X-Idempotency-Key": String(payload.submissionId),
        "X-Source": "ImmaculateDrywallRepair.com",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if (res.ok) {
      return { success: true };
    }

    let snippet = "";
    try {
      const text = await res.text();
      snippet = text.slice(0, 200);
    } catch {
      snippet = "(could not read response body)";
    }
    console.error(
      `[FormanAI] Non-2xx response: ${res.status} ${res.statusText} — ${snippet}`,
    );
    return { success: false };
  } catch (err: unknown) {
    if (err instanceof DOMException && err.name === "AbortError") {
      console.error(`[FormanAI] Request timed out after ${TIMEOUT_MS}ms`);
    } else {
      console.error(
        `[FormanAI] Network error: ${err instanceof Error ? err.message : String(err)}`,
      );
    }
    return { success: false };
  } finally {
    clearTimeout(timer);
  }
}
