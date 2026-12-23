import { createHmac, timingSafeEqual } from "node:crypto";
import type { WebhookEventEnvelope } from "./api/types/WebhookEventEnvelope.js";

/** The delivery was not signed by nexmail with this secret, or is too old. */
export class WebhookSignatureError extends Error {
    override name = "WebhookSignatureError";
}

/**
 * Checks a webhook's signature and returns the event.
 *
 * @param rawBody The body exactly as it arrived, before any JSON parsing
 * @param signature The NexMail-Signature header
 * @param secret The endpoint's signing secret (whsec_...)
 * @param toleranceSeconds How old a delivery may be
 */
export function verifyWebhook(
    rawBody: string | Uint8Array,
    signature: string | null | undefined,
    secret: string,
    toleranceSeconds = 300,
): WebhookEventEnvelope {
    if (!secret) throw new WebhookSignatureError("The signing secret is empty");
    const [, time, given] = /^t=(\d{1,12}),v1=([0-9a-f]{64})$/.exec(signature ?? "") ?? [];
    if (!time || !given) throw new WebhookSignatureError("The NexMail-Signature header is missing or malformed");
    const expected = createHmac("sha256", secret).update(`${time}.`).update(rawBody).digest();
    if (!timingSafeEqual(expected, Buffer.from(given, "hex"))) throw new WebhookSignatureError("The signature does not match");
    if (Math.abs(Date.now() / 1000 - Number(time)) > toleranceSeconds) throw new WebhookSignatureError("The delivery is too old");
    return JSON.parse(typeof rawBody === "string" ? rawBody : new TextDecoder().decode(rawBody));
}
