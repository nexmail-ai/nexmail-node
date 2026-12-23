# nexmail for Node and TypeScript

Generated from the [nexmail API](https://api.nexmail.ai/public/docs). Every method is in [reference.md](reference.md).

```sh
npm install nexmail
```

```ts
import { NexmailClient } from 'nexmail';

const nexmail = new NexmailClient(); // reads NEXMAIL_API_KEY

await nexmail.messages.send({
  clientId: 'your-brand-id',
  idempotencyKey: 'receipt-1042',
  to: { email: 'ana@example.com' },
  email: { subject: 'Your receipt', html: '<p>Thank you!</p>' },
});

for await (const brand of await nexmail.brands.list()) console.log(brand.name);
```

## Webhooks

A delivery is refused when it is more than five minutes old. The same one can arrive twice, so skip an `id` you have seen.

```ts
import { verifyWebhook } from 'nexmail/webhook';

// Throws WebhookSignatureError if nexmail did not send it. Pass the body as it arrived, not parsed.
const event = verifyWebhook(rawBody, req.headers['nexmail-signature'], process.env.NEXMAIL_WEBHOOK_SECRET);
```

## Retries

Reads are retried twice on a timeout, 408, 429 or 5xx. **POSTs are never retried for you**, so a
message cannot go out twice. To repeat one safely, send the same idempotency key again.
