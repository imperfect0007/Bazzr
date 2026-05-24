export type DeliveryPayload = {
  to: string;
  subject?: string;
  body: string;
  metadata?: Record<string, unknown>;
};

export type DeliveryResult = {
  success: boolean;
  externalId?: string;
  error?: string;
};

export interface NotificationProvider {
  send(payload: DeliveryPayload): Promise<DeliveryResult>;
}

export class WhatsAppProvider implements NotificationProvider {
  async send(payload: DeliveryPayload): Promise<DeliveryResult> {
    const apiUrl = process.env.WHATSAPP_API_URL;
    const token = process.env.WHATSAPP_API_TOKEN;
    if (!apiUrl || !token) {
      console.warn("[whatsapp] Provider not configured — queuing only");
      return { success: true, externalId: `mock-wa-${Date.now()}` };
    }
    try {
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ to: payload.to, message: payload.body, ...payload.metadata }),
      });
      if (!res.ok) return { success: false, error: await res.text() };
      const data = (await res.json()) as { id?: string };
      return { success: true, externalId: data.id };
    } catch (e) {
      return { success: false, error: e instanceof Error ? e.message : "WhatsApp send failed" };
    }
  }
}

export class EmailProvider implements NotificationProvider {
  async send(payload: DeliveryPayload): Promise<DeliveryResult> {
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.RESEND_FROM_EMAIL ?? "BAZZR <noreply@bazzr.app>";
    if (!apiKey) {
      console.warn("[email] Resend not configured — queuing only");
      return { success: true, externalId: `mock-email-${Date.now()}` };
    }
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from,
          to: payload.to,
          subject: payload.subject ?? "Update from your store",
          html: payload.body,
        }),
      });
      if (!res.ok) return { success: false, error: await res.text() };
      const data = (await res.json()) as { id?: string };
      return { success: true, externalId: data.id };
    } catch (e) {
      return { success: false, error: e instanceof Error ? e.message : "Email send failed" };
    }
  }
}

export class PushProvider implements NotificationProvider {
  async send(_payload: DeliveryPayload): Promise<DeliveryResult> {
    return { success: true, externalId: `mock-push-${Date.now()}` };
  }
}

export function getProvider(channel: "whatsapp" | "email" | "push"): NotificationProvider {
  switch (channel) {
    case "whatsapp":
      return new WhatsAppProvider();
    case "email":
      return new EmailProvider();
    default:
      return new PushProvider();
  }
}
