# Reference
## Brands
<details><summary><code>client.brands.<a href="/src/api/resources/brands/client/Client.ts">list</a>({ ...params }) -> core.Page&lt;Nexmail.BrandSummary, Nexmail.BrandList&gt;</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

**Required scope:** `brands:read`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const pageableResponse = await client.brands.list();
for await (const item of pageableResponse) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.brands.list();
while (page.hasNextPage()) {
    page = await page.getNextPage();
}

// You can also access the underlying response
const response = page.response;

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.ListBrandsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `BrandsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.brands.<a href="/src/api/resources/brands/client/Client.ts">create</a>({ ...params }) -> Nexmail.CreateBrandResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a brand and its profile on the plan named in `plan` (required). When scrapeWebsite is true, AI extraction runs asynchronously against websiteUrl; poll GET /brands/{clientId}/extraction for progress. Subject to your plan's brand limit.

**Required scope:** `brands:write`  
**Rate limit:** This endpoint is expensive to serve and is metered more tightly than ordinary reads and writes. The budget is shared across every key in your organization. Read the `X-RateLimit-*` response headers for your current allowance.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.brands.create({
    name: "Acme Supply Co.",
    plan: "white_glove_trial"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.CreateBrand` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `BrandsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.brands.<a href="/src/api/resources/brands/client/Client.ts">get</a>({ ...params }) -> Nexmail.BrandResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

**Required scope:** `brands:read`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.brands.get({
    clientId: "clientId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.GetBrandsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `BrandsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.brands.<a href="/src/api/resources/brands/client/Client.ts">update</a>({ ...params }) -> Nexmail.BrandResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Only the fields you send are changed. writingStyleGuidelines, socialLinks and socialIcons are merged rather than replaced, so a partial update keeps the sub-fields and platforms you did not name.

**Required scope:** `brands:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.brands.update({
    clientId: "clientId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.UpdateBrandsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `BrandsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.brands.<a href="/src/api/resources/brands/client/Client.ts">extractionStatus</a>({ ...params }) -> Nexmail.BrandExtraction</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

**Required scope:** `brands:read`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.brands.extractionStatus({
    clientId: "clientId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.ExtractionStatusBrandsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `BrandsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.brands.<a href="/src/api/resources/brands/client/Client.ts">triggerExtraction</a>({ ...params }) -> Nexmail.BrandExtraction</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Queues an AI extraction pass against the brand website and returns immediately. Re-running overwrites extracted fields; values you set explicitly may be replaced.

**Required scope:** `brands:write`  
**Rate limit:** This endpoint is expensive to serve and is metered more tightly than ordinary reads and writes. The budget is shared across every key in your organization. Read the `X-RateLimit-*` response headers for your current allowance.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.brands.triggerExtraction({
    clientId: "clientId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.TriggerExtraction` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `BrandsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## Knowledge
<details><summary><code>client.knowledge.<a href="/src/api/resources/knowledge/client/Client.ts">list</a>({ ...params }) -> core.Page&lt;Nexmail.KnowledgeEntry, Nexmail.KnowledgeEntryList&gt;</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

**Required scope:** `brands:read`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const pageableResponse = await client.knowledge.list({
    clientId: "clientId"
});
for await (const item of pageableResponse) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.knowledge.list({
    clientId: "clientId"
});
while (page.hasNextPage()) {
    page = await page.getNextPage();
}

// You can also access the underlying response
const response = page.response;

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.ListKnowledgeRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `KnowledgeClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.knowledge.<a href="/src/api/resources/knowledge/client/Client.ts">create</a>({ ...params }) -> Nexmail.KnowledgeEntryResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

The entry is active immediately and used on the next design, like one added in the app.

**Required scope:** `brands:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.knowledge.create({
    clientId: "clientId",
    type: "fact",
    statement: "statement"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.KnowledgeEntryCreate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `KnowledgeClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.knowledge.<a href="/src/api/resources/knowledge/client/Client.ts">get</a>({ ...params }) -> Nexmail.KnowledgeEntryResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

**Required scope:** `brands:read`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.knowledge.get({
    clientId: "clientId",
    entryId: "entryId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.GetKnowledgeRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `KnowledgeClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.knowledge.<a href="/src/api/resources/knowledge/client/Client.ts">delete</a>({ ...params }) -> Nexmail.DeletedKnowledgeEntryResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

**Required scope:** `brands:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.knowledge.delete({
    clientId: "clientId",
    entryId: "entryId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.DeleteKnowledgeRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `KnowledgeClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.knowledge.<a href="/src/api/resources/knowledge/client/Client.ts">update</a>({ ...params }) -> Nexmail.KnowledgeEntryResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Only the fields you send are changed. tags and channels replace the existing lists.

**Required scope:** `brands:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.knowledge.update({
    clientId: "clientId",
    entryId: "entryId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.KnowledgeEntryUpdate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `KnowledgeClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## Products
<details><summary><code>client.products.<a href="/src/api/resources/products/client/Client.ts">list</a>({ ...params }) -> core.Page&lt;Nexmail.Product, Nexmail.ProductList&gt;</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Without q, returns the catalog newest-first. With q, runs semantic search over the catalog falling back to keyword matching, ranked by relevance.

**Required scope:** `products:read`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const pageableResponse = await client.products.list({
    clientId: "clientId"
});
for await (const item of pageableResponse) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.products.list({
    clientId: "clientId"
});
while (page.hasNextPage()) {
    page = await page.getNextPage();
}

// You can also access the underlying response
const response = page.response;

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.ListProductsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProductsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.products.<a href="/src/api/resources/products/client/Client.ts">upsert</a>({ ...params }) -> Nexmail.ProductResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Upserts on externalId. If this brand also has a connected storefront integration, that sync writes the same rows and may overwrite these values on its next run.

**Required scope:** `products:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.products.upsert({
    clientId: "clientId",
    externalId: "sku-tee-blue",
    title: "Organic Cotton Tee"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.UpsertProductsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProductsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.products.<a href="/src/api/resources/products/client/Client.ts">get</a>({ ...params }) -> Nexmail.ProductResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

**Required scope:** `products:read`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.products.get({
    clientId: "clientId",
    productId: "productId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.GetProductsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProductsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.products.<a href="/src/api/resources/products/client/Client.ts">delete</a>({ ...params }) -> Nexmail.DeletedProductResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Soft-deletes by archiving. A storefront sync that still lists the product will restore it on its next run.

**Required scope:** `products:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.products.delete({
    clientId: "clientId",
    productId: "productId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.DeleteProductsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProductsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.products.<a href="/src/api/resources/products/client/Client.ts">bulkUpsert</a>({ ...params }) -> Nexmail.BulkProductUpsertResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Upserts many products in one call, matching on externalId. Items are independent: one bad item is reported in results and does not roll back the others.

**Required scope:** `products:write`  
**Rate limit:** This endpoint is expensive to serve and is metered more tightly than ordinary reads and writes. The budget is shared across every key in your organization. Read the `X-RateLimit-*` response headers for your current allowance.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.products.bulkUpsert({
    clientId: "clientId",
    products: [{
            externalId: "sku-tee-blue",
            title: "Organic Cotton Tee"
        }]
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.BulkProductUpsert` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProductsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## Templates
<details><summary><code>client.templates.<a href="/src/api/resources/templates/client/Client.ts">list</a>({ ...params }) -> core.Page&lt;Nexmail.TemplateSummary, Nexmail.TemplateList&gt;</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

**Required scope:** `templates:read`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const pageableResponse = await client.templates.list({
    clientId: "clientId"
});
for await (const item of pageableResponse) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.templates.list({
    clientId: "clientId"
});
while (page.hasNextPage()) {
    page = await page.getNextPage();
}

// You can also access the underlying response
const response = page.response;

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.ListTemplatesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TemplatesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.templates.<a href="/src/api/resources/templates/client/Client.ts">generate</a>({ ...params }) -> Nexmail.GenerationStartedResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Opens a production ticket from your brief and returns its id immediately. An alias of POST /v1/public/brands/{clientId}/tickets, which is the same call under the name that describes it: production starts straight away, a NexMail lead reviews the result and publishes it to you, and the ticket.* webhooks announce each move. templateId in the response is always null here, because a commission has no document until one is built and published to you; the ticket reports it as soon as there is one. generationId is kept as a correlation id and now carries the ticket id, so an integration matching webhooks on it still works. Commissioned work is covered by the brand Base or White Glove plan rather than by the monthly email allowance, and a brand may have ten open tickets (queued, in production or in review) at once.

**Required scope:** `templates:write`  
**Rate limit:** This endpoint is expensive to serve and is metered more tightly than ordinary reads and writes. The budget is shared across every key in your organization. Read the `X-RateLimit-*` response headers for your current allowance.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.templates.generate({
    clientId: "clientId",
    prompt: "prompt"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.GenerateTemplate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TemplatesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.templates.<a href="/src/api/resources/templates/client/Client.ts">get</a>({ ...params }) -> Nexmail.TemplateResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Includes the compiled HTML when the template has been compiled.

**Required scope:** `templates:read`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.templates.get({
    clientId: "clientId",
    templateId: "templateId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.GetTemplatesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TemplatesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.templates.<a href="/src/api/resources/templates/client/Client.ts">delete</a>({ ...params }) -> Nexmail.DeletedTemplateResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Removes the design from My Emails and from this API. It is archived rather than erased, the same as deleting it in the app. A design whose ticket is still open or scheduled answers 409: cancel the ticket instead, which archives the design with it when it was never exported. A scheduled ticket can be cancelled once its campaign is stopped in your sending platform, which returns the ticket to review on its own; a design kept by that cancel can then be archived here.

**Required scope:** `templates:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.templates.delete({
    clientId: "clientId",
    templateId: "templateId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.DeleteTemplatesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TemplatesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.templates.<a href="/src/api/resources/templates/client/Client.ts">runPreflight</a>({ ...params }) -> Nexmail.PreflightResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Validates a template before sending: links, images, unsubscribe, merge tags, accessibility and more.

**Required scope:** `templates:read`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.templates.runPreflight({
    clientId: "clientId",
    templateId: "templateId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.RunPreflightTemplatesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TemplatesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.templates.<a href="/src/api/resources/templates/client/Client.ts">edit</a>({ ...params }) -> Nexmail.GenerationStartedResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Opens a revision round on the commission this template was produced for: the design goes back into production and comes back to you changed. An alias of POST /v1/public/brands/{clientId}/tickets/{ticketId}/revisions, resolved by looking up the ticket behind the template, so it carries that endpoint's rules -- only valid while the ticket is waiting on your review. Rounds are unlimited. A template that was not commissioned through the service has no round to open and answers 400. The prompt is the whole instruction: the other request fields are accepted and ignored, and each says so.

**Required scope:** `templates:write`  
**Rate limit:** This endpoint is expensive to serve and is metered more tightly than ordinary reads and writes. The budget is shared across every key in your organization. Read the `X-RateLimit-*` response headers for your current allowance.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.templates.edit({
    clientId: "clientId",
    templateId: "templateId",
    prompt: "prompt"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.EditTemplate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TemplatesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## Tickets
<details><summary><code>client.tickets.<a href="/src/api/resources/tickets/client/Client.ts">list</a>({ ...params }) -> core.Page&lt;Nexmail.Ticket, Nexmail.TicketList&gt;</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Every ticket for this brand, newest first, whatever its state. Ordered by creation so an offset walk is stable while work moves underneath it.

**Required scope:** `templates:read`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const pageableResponse = await client.tickets.list({
    clientId: "clientId"
});
for await (const item of pageableResponse) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.tickets.list({
    clientId: "clientId"
});
while (page.hasNextPage()) {
    page = await page.getNextPage();
}

// You can also access the underlying response
const response = page.response;

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.ListTicketsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TicketsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.tickets.<a href="/src/api/resources/tickets/client/Client.ts">create</a>({ ...params }) -> Nexmail.TicketCreatedResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Opens a production ticket from a brief and returns its id immediately. Production starts straight away; a NexMail lead reviews the result and publishes it to you, and the ticket.* webhooks announce each move. Email and section tickets can be commissioned here. Name, subject and preview text are optional: supply them to control them, omit them and they are written for you. Send abTest to have the email go out as an A/B test, which needs an email platform that can run one and a contracted engagement. Commissioned work is covered by the brand Base or White Glove plan rather than by the monthly email allowance, and a brand may have ten open tickets (queued, in production or in review) at once.

**Required scope:** `templates:write`  
**Rate limit:** This endpoint is expensive to serve and is metered more tightly than ordinary reads and writes. The budget is shared across every key in your organization. Read the `X-RateLimit-*` response headers for your current allowance.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.tickets.create({
    clientId: "clientId",
    prompt: "prompt"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.CreateTicket` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TicketsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.tickets.<a href="/src/api/resources/tickets/client/Client.ts">get</a>({ ...params }) -> Nexmail.TicketResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

The state of one commission. `templateId` is null until a lead publishes the design, and a non-null value is the signal that GET /templates/{templateId} will answer for it. On an A/B test, `abTest` describes what is being tested and `variants` lists the versions you can fetch, under the same rule.

**Required scope:** `templates:read`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.tickets.get({
    clientId: "clientId",
    ticketId: "ticketId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.GetTicketsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TicketsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.tickets.<a href="/src/api/resources/tickets/client/Client.ts">update</a>({ ...params }) -> Nexmail.TicketResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Moves the send date (and optionally the time) of an email that carries one. The same rules as the nexmail calendar apply: a date in the past is refused, and a date inside the production lead time is accepted. For a ticket already `scheduled` in your sending platform, `moveAtPlatform` says whether the campaign there moves too; without it the request answers 409 so you can ask. Moving the campaign is supported for Klaviyo; other platforms answer 409 and the time is changed there by hand. A ticket that has been sent, delivered or cancelled cannot be moved.

**Required scope:** `templates:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.tickets.update({
    clientId: "clientId",
    ticketId: "ticketId",
    sendDate: "2026-11-24"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.TicketUpdate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TicketsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.tickets.<a href="/src/api/resources/tickets/client/Client.ts">requestRevision</a>({ ...params }) -> Nexmail.TicketResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Opens a revision round: the design goes back into production and comes back to you changed. Only valid while the ticket is `in_review` -- a ticket in any other state answers 409, because there is nothing you have been shown to revise. Rounds are unlimited. To influence work that is still being built, use direction instead.

**Required scope:** `templates:write`  
**Rate limit:** This endpoint is expensive to serve and is metered more tightly than ordinary reads and writes. The budget is shared across every key in your organization. Read the `X-RateLimit-*` response headers for your current allowance.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.tickets.requestRevision({
    clientId: "clientId",
    ticketId: "ticketId",
    prompt: "prompt"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.TicketRevision` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TicketsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.tickets.<a href="/src/api/resources/tickets/client/Client.ts">steer</a>({ ...params }) -> Nexmail.TicketResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Pushes a note into the live production session and restarts it against the note. This is not a revision round: nothing counts against your allowance, no round opens, and it applies to work still being built rather than to a design you have been shown. Use it to correct or add to the brief while the ticket is `queued` or `in_production`; any other status answers 409, and once the design reaches you, revisions is the endpoint that applies.

**Required scope:** `templates:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.tickets.steer({
    clientId: "clientId",
    ticketId: "ticketId",
    note: "note"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.TicketDirection` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TicketsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.tickets.<a href="/src/api/resources/tickets/client/Client.ts">approve</a>({ ...params }) -> Nexmail.TicketResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Says yes to the design you have been shown: open comment threads are closed, the approval is recorded, and the design is released. Where the ticket carries a send date and the brand has auto-scheduling on, releasing it pushes the campaign to your ESP and the ticket becomes `scheduled`. An email commissioned through this API carries no send date, so there is nothing to schedule: approval hands the design over and the ticket becomes `delivered`, which also frees its place under the open-ticket limit. Scheduling it is a separate act on your side. Only valid while the ticket is `in_review`; anything else answers 409.

**Required scope:** `templates:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.tickets.approve({
    clientId: "clientId",
    ticketId: "ticketId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.ApproveTicketsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TicketsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.tickets.<a href="/src/api/resources/tickets/client/Client.ts">cancel</a>({ ...params }) -> Nexmail.TicketResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Cancels a ticket at any point before it is scheduled, sent or delivered, frees its open-ticket slot, and removes it from the calendar. By default the design is also archived out of My Emails when it has never been exported or used elsewhere; pass `archiveTemplate: false` to keep it, or `true` to answer 400 rather than keep it. Cancelling an already cancelled ticket is a no-op. Sent or delivered work answers 400. A `scheduled` ticket answers 400 while its campaign is still scheduled in your sending platform; we never unschedule it there for you. Once you stop the campaign there, the ticket returns to `in_review` on its own and can be cancelled. A design that went to your platform counts as exported, so cancelling keeps it rather than archiving it.

**Required scope:** `templates:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.tickets.cancel({
    clientId: "clientId",
    ticketId: "ticketId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.TicketCancel` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TicketsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## Media
<details><summary><code>client.media.<a href="/src/api/resources/media/client/Client.ts">list</a>({ ...params }) -> core.Page&lt;Nexmail.MediaAsset, Nexmail.MediaList&gt;</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

**Required scope:** `media:read`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const pageableResponse = await client.media.list({
    clientId: "clientId"
});
for await (const item of pageableResponse) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.media.list({
    clientId: "clientId"
});
while (page.hasNextPage()) {
    page = await page.getNextPage();
}

// You can also access the underlying response
const response = page.response;

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.ListMediaRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MediaClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.media.<a href="/src/api/resources/media/client/Client.ts">import</a>({ ...params }) -> Nexmail.MediaResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Fetches the image server-side and stores it in the brand media library. The URL must be publicly reachable.

**Required scope:** `media:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.media.import({
    clientId: "clientId",
    url: "https://cdn.example.com/hero.jpg"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.ImportMedia` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MediaClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## Esp
<details><summary><code>client.esp.<a href="/src/api/resources/esp/client/Client.ts">integrations</a>({ ...params }) -> Nexmail.EspIntegrationsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

**Required scope:** `esp:read`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.esp.integrations({
    clientId: "clientId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.IntegrationsEspRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `EspClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.esp.<a href="/src/api/resources/esp/client/Client.ts">audiences</a>({ ...params }) -> Nexmail.EspAudiencesResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

**Required scope:** `esp:read`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.esp.audiences({
    clientId: "clientId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.AudiencesEspRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `EspClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.esp.<a href="/src/api/resources/esp/client/Client.ts">exports</a>({ ...params }) -> Nexmail.EspExportList</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Use this to decide whether to update an existing ESP template or create a new one.

**Required scope:** `esp:read`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.esp.exports({
    clientId: "clientId",
    templateId: ["templateId"]
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.ExportsEspRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `EspClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.esp.<a href="/src/api/resources/esp/client/Client.ts">exportTemplate</a>({ ...params }) -> Nexmail.EspExportResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Compiles the template server-side at request time, so the export always reflects the current version.

**Required scope:** `esp:export`  
**Rate limit:** This endpoint is expensive to serve and is metered more tightly than ordinary reads and writes. The budget is shared across every key in your organization. Read the `X-RateLimit-*` response headers for your current allowance.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.esp.exportTemplate({
    clientId: "clientId",
    templateId: "templateId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.EspExportTemplate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `EspClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.esp.<a href="/src/api/resources/esp/client/Client.ts">createCampaign</a>({ ...params }) -> Nexmail.EspCampaignResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Syncs the template into the ESP first, so calling export-template beforehand is unnecessary. Creates a draft unless publishAfterCreate is true, which additionally requires the esp:send scope.

**Required scope:** `esp:export`  
**Rate limit:** This endpoint is expensive to serve and is metered more tightly than ordinary reads and writes. The budget is shared across every key in your organization. Read the `X-RateLimit-*` response headers for your current allowance.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.esp.createCampaign({
    clientId: "clientId",
    templateId: "templateId",
    subject: "subject",
    fromName: "fromName",
    fromEmail: "fromEmail",
    includeAudienceIds: ["includeAudienceIds"],
    sendTimeOption: "scheduled"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.EspCreateCampaign` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `EspClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.esp.<a href="/src/api/resources/esp/client/Client.ts">senders</a>({ ...params }) -> Nexmail.EspSendersResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

The brand's default sender first, then its saved senders, most recently used first. Pass one's fromName and fromEmail when creating a campaign; a new sender is saved to the brand when used.

**Required scope:** `esp:read`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.esp.senders({
    clientId: "clientId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.SendersEspRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `EspClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.esp.<a href="/src/api/resources/esp/client/Client.ts">omnichannelDrafts</a>({ ...params }) -> Nexmail.EspOmnichannelDraftsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

nexmail-made omnichannel campaigns that are still drafts, newest first, with their email paths.

**Required scope:** `esp:read`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.esp.omnichannelDrafts({
    clientId: "clientId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.OmnichannelDraftsEspRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `EspClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.esp.<a href="/src/api/resources/esp/client/Client.ts">addOmnichannelPath</a>({ ...params }) -> Nexmail.EspAddOmnichannelPathResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Adds one email with its own audience to a nexmail-made omnichannel campaign that is still a draft. Never schedules or sends; 409 OMNICHANNEL_NOT_DRAFT once the campaign has left draft.

**Required scope:** `esp:export`  
**Rate limit:** This endpoint is expensive to serve and is metered more tightly than ordinary reads and writes. The budget is shared across every key in your organization. Read the `X-RateLimit-*` response headers for your current allowance.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.esp.addOmnichannelPath({
    clientId: "clientId",
    espCampaignId: "espCampaignId",
    templateId: "templateId",
    includeAudienceIds: ["includeAudienceIds"]
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.EspAddOmnichannelPath` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `EspClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## Webhooks
<details><summary><code>client.webhooks.<a href="/src/api/resources/webhooks/client/Client.ts">list</a>() -> Nexmail.WebhookEndpointList</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Signing secrets are never included; rotate one to obtain its value again.

**Required scope:** `webhooks:read`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.webhooks.list();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `WebhooksClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.webhooks.<a href="/src/api/resources/webhooks/client/Client.ts">create</a>({ ...params }) -> Nexmail.WebhookEndpointWithSecretResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns the signing secret once. Store it: it is not retrievable afterwards, only replaceable via secret rotation.

**Required scope:** `webhooks:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.webhooks.create({
    url: "https://example.com/hooks/nexmail",
    enabledEvents: ["email.generated", "brand.extraction.completed"]
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.CreateWebhook` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WebhooksClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.webhooks.<a href="/src/api/resources/webhooks/client/Client.ts">get</a>({ ...params }) -> Nexmail.WebhookEndpointResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

**Required scope:** `webhooks:read`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.webhooks.get({
    webhookId: "webhookId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.GetWebhooksRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WebhooksClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.webhooks.<a href="/src/api/resources/webhooks/client/Client.ts">delete</a>({ ...params }) -> Nexmail.DeletedWebhookResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Deletes its delivery history too. Deliveries still in retry are abandoned.

**Required scope:** `webhooks:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.webhooks.delete({
    webhookId: "webhookId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.DeleteWebhooksRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WebhooksClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.webhooks.<a href="/src/api/resources/webhooks/client/Client.ts">update</a>({ ...params }) -> Nexmail.WebhookEndpointResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Only the fields you send are changed. Setting status back to active also clears the failure counter, so a re-enabled endpoint gets a full retry budget.

**Required scope:** `webhooks:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.webhooks.update({
    webhookId: "webhookId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.UpdateWebhook` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WebhooksClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.webhooks.<a href="/src/api/resources/webhooks/client/Client.ts">rotateSecret</a>({ ...params }) -> Nexmail.WebhookEndpointWithSecretResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Issues a new secret and returns it once. The previous secret stops verifying immediately, so deploy the new one before rotating if you cannot tolerate rejected deliveries.

**Required scope:** `webhooks:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.webhooks.rotateSecret({
    webhookId: "webhookId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.RotateSecretWebhooksRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WebhooksClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.webhooks.<a href="/src/api/resources/webhooks/client/Client.ts">listDeliveries</a>({ ...params }) -> core.Page&lt;Nexmail.WebhookDelivery, Nexmail.WebhookDeliveryList&gt;</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Newest first. Use this to diagnose why an endpoint stopped receiving events: it records the response status, the error and the retry schedule for each attempt.

**Required scope:** `webhooks:read`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const pageableResponse = await client.webhooks.listDeliveries({
    webhookId: "webhookId"
});
for await (const item of pageableResponse) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.webhooks.listDeliveries({
    webhookId: "webhookId"
});
while (page.hasNextPage()) {
    page = await page.getNextPage();
}

// You can also access the underlying response
const response = page.response;

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.ListDeliveriesWebhooksRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WebhooksClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.webhooks.<a href="/src/api/resources/webhooks/client/Client.ts">sendTestDelivery</a>({ ...params }) -> Nexmail.SendTestDeliveryResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Queues one delivery to this endpoint immediately, regardless of what it is subscribed to, so you can verify signature checking before wiring up real events. Payload data is synthetic.

**Required scope:** `webhooks:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.webhooks.sendTestDelivery({
    webhookId: "webhookId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.SendTestDelivery` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WebhooksClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## Users
<details><summary><code>client.users.<a href="/src/api/resources/users/client/Client.ts">saveBatch</a>({ ...params }) -> Nexmail.UsersBatchResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

For bringing your users over. Each is saved as in PUT /users/{userId}, and one that cannot be does not stop the others: it has an error in the answer.

**Required scope:** `profiles:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.users.saveBatch({
    clientId: "clientId",
    users: [{
            userId: "userId"
        }]
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.UsersBatchInput` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `UsersClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.users.<a href="/src/api/resources/users/client/Client.ts">get</a>({ ...params }) -> Nexmail.UserResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

The person with this user ID: their address and the phones they are signed in on, with whether a push would show on each. GET /profiles/{profileId} has the rest.

**Required scope:** `profiles:read`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.users.get({
    clientId: "clientId",
    userId: "userId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.GetUsersRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `UsersClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.users.<a href="/src/api/resources/users/client/Client.ts">save</a>({ ...params }) -> Nexmail.SavedUserResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Stores what your server knows about the person with this user ID; a field you leave out is left as it is, and properties merge into the existing ones. A new user ID with an email joins the person who has that address, unless that person already has another user ID. Optional: signing in from your app, and sending with a userId and an email, create the user too. It never changes email consent.

**Required scope:** `profiles:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.users.save({
    clientId: "clientId",
    userId: "userId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.UserInput` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `UsersClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.users.<a href="/src/api/resources/users/client/Client.ts">delete</a>({ ...params }) -> Nexmail.PrivacyRequestResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Erases the person, for when they delete their account: as DELETE /profiles/{profileId}, and it cannot be undone. Their phones stop getting pushes, messages still waiting are not sent, and the content of sent ones is deleted. Everyone in the brand with the same email address counts as the same person. Follow it with GET /privacy-requests/{requestId}.

**Required scope:** `profiles:delete`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.users.delete({
    clientId: "clientId",
    userId: "userId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.DeleteUsersRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `UsersClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## Profiles
<details><summary><code>client.profiles.<a href="/src/api/resources/profiles/client/Client.ts">findByEmail</a>({ ...params }) -> Nexmail.ProfilesResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Every profile of the brand with this exact address (case-insensitive), with custom properties, email consent, suppression and list memberships. A brand can hold one person as several profiles (a store, an ESP and nexmail each write their own row); they are returned oldest first, and the list is empty when there is none. Requires the brand to send through nexmail: 403 NATIVE_SENDING_DISABLED when the organization does not, 404 when the brand has no sending domain set up.

**Required scope:** `profiles:read`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.profiles.findByEmail({
    clientId: "clientId",
    email: "email"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.FindByEmailProfilesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProfilesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.profiles.<a href="/src/api/resources/profiles/client/Client.ts">upsert</a>({ ...params }) -> Nexmail.ProfileResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Upserts on externalId when given, else on email (case-insensitive), within the brand. Names are set when given; properties merge into the existing ones. Requires the brand to send through nexmail: 403 NATIVE_SENDING_DISABLED when the organization does not, 404 when the brand has no sending domain set up.

**Required scope:** `profiles:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.profiles.upsert({
    clientId: "clientId",
    email: "email"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.ProfileInput` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProfilesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.profiles.<a href="/src/api/resources/profiles/client/Client.ts">get</a>({ ...params }) -> Nexmail.ProfileDetailResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

One profile by its nexmail id: identifiers, names, custom properties, email consent, the suppression that blocks its address (if any) and its memberships of the brand's lists. 404 when the profile is not the brand's.

**Required scope:** `profiles:read`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.profiles.get({
    clientId: "clientId",
    profileId: "profileId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.GetProfilesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProfilesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.profiles.<a href="/src/api/resources/profiles/client/Client.ts">delete</a>({ ...params }) -> Nexmail.PrivacyRequestResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Erases the person this profile belongs to from the brand: the profile and every other profile of the brand with the same address, their identities, list memberships, consent records, flow runs and send history links, at once. Their events are deleted asynchronously, about 15 to 20 minutes later (ClickHouse rows are hidden from every read when that step runs and physically removed at the next merge of their parts); poll GET /privacy-requests/{requestId}. The address is kept only as a one-way hash, as an unsubscribe, so nexmail never mails the person again (from an import, a sync or an old send); a new signup by the person is new consent and lifts it. Daily metric counts keep the person's contribution, with no identifier. Other brands' data is never touched. Irreversible. This erases what nexmail holds: a full erasure also needs the person deleted in the brand's store (Shopify) and in Klaviyo, or their next sync brings the profile back; the tombstone still stops mail if it does. 404 when the profile is not the brand's.

**Required scope:** `profiles:delete`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.profiles.delete({
    clientId: "clientId",
    profileId: "profileId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.DeleteProfilesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProfilesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.profiles.<a href="/src/api/resources/profiles/client/Client.ts">unsubscribe</a>({ ...params }) -> Nexmail.ProfileUnsubscribeResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Brand-wide email unsubscribe, as the unsubscribe link in an email does: the profile leaves every list of the brand (pending signups included), its email consent becomes unsubscribed, its address is suppressed for the brand, and a consent record is written for each change. Only a new subscribe (a signup, or POST /lists/{listId}/subscribe) brings it back. already_unsubscribed means nothing changed. 404 when the profile is not the brand's.

**Required scope:** `lists:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.profiles.unsubscribe({
    clientId: "clientId",
    profileId: "profileId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.UnsubscribeProfilesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProfilesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.profiles.<a href="/src/api/resources/profiles/client/Client.ts">suppress</a>({ ...params }) -> Nexmail.ProfileSuppressResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Manual suppression: the address is never mailed by the brand again, whatever its list memberships, and a signup does not lift it (only the brand can, in the dashboard). Upgrades an earlier unsubscribe; a complaint, an imported or a manual suppression is left as it is and reported as already_suppressed. Writes a consent record when it changes something. 404 when the profile is not the brand's, 422 when it has no email address.

**Required scope:** `lists:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.profiles.suppress({
    clientId: "clientId",
    profileId: "profileId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.SuppressProfilesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProfilesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.profiles.<a href="/src/api/resources/profiles/client/Client.ts">updateProperties</a>({ ...params }) -> Nexmail.ProfilePropertiesResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Sets (null removes) custom properties on one profile by its nexmail id (the profileId a create or update returned). Values are checked against the brand's property catalog types, leniently; unknown keys are accepted and added to the catalog. Reserved keys (email, phone, phone_number, first_name, last_name, $-prefixed) are ignored and listed in ignoredKeys. 404 when the profile is not the brand's. 422 when a value does not fit its property's type, a key holds ] or |, or the profile would pass 200 keys or 32 KB.

**Required scope:** `profiles:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.profiles.updateProperties({
    clientId: "clientId",
    profileId: "profileId",
    properties: {
        "key": "value"
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.ProfilePropertiesInput` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ProfilesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## PrivacyRequests
<details><summary><code>client.privacyRequests.<a href="/src/api/resources/privacyRequests/client/Client.ts">get</a>({ ...params }) -> Nexmail.PrivacyRequestResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

processing until the person's events are deleted (about 15 to 20 minutes after the request), then completed. 404 for a request of another brand.

**Required scope:** `profiles:delete`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.privacyRequests.get({
    clientId: "clientId",
    requestId: "requestId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.GetPrivacyRequestsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PrivacyRequestsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## Lists
<details><summary><code>client.lists.<a href="/src/api/resources/lists/client/Client.ts">list</a>({ ...params }) -> Nexmail.ListsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists the brand sends to through nexmail, by name, with their subscribed member counts. Requires the brand to send through nexmail: 403 NATIVE_SENDING_DISABLED when the organization does not, 404 when the brand has no sending domain set up.

**Required scope:** `lists:read`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.lists.list({
    clientId: "clientId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.ListListsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ListsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.lists.<a href="/src/api/resources/lists/client/Client.ts">create</a>({ ...params }) -> Nexmail.CreateListResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a list by name, optionally with double opt-in. A new list is open to browser signup forms unless openToForms is false. Names are unique per brand, case-insensitive: a live list with the name comes back as it is, with created false and its settings unchanged (so a retry is safe). 409 when the name belongs to a list that was deleted. Requires the brand to send through nexmail: 403 NATIVE_SENDING_DISABLED when the organization does not, 404 when the brand has no sending domain set up.

**Required scope:** `lists:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.lists.create({
    clientId: "clientId",
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.CreateList` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ListsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.lists.<a href="/src/api/resources/lists/client/Client.ts">subscribe</a>({ ...params }) -> Nexmail.SubscribeResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates or updates the profile like POST /profiles, then subscribes it with a consent record. Single opt-in lists subscribe the person at once. Double opt-in lists (the list's setting in nexmail) record the person as pending and send them a confirmation email; they are subscribed, and the list's flows start, only when they confirm. A repeat call within 24 hours sends no second email, and an unconfirmed signup expires after 7 days. There is no way to skip confirmation over the API: imports with existing consent go through the dashboard. A person who unsubscribed is subscribed again only through this call, which is a new consent and is recorded as one; it also lifts their unsubscribe from the brand. Suppressions for hard bounces, spam complaints and manual or imported suppressions are never lifted: the membership is recorded and suppressed comes back true (on a double opt-in list, no confirmation email is sent). already_subscribed means nothing changed and no consent record was written. Requires the brand to send through nexmail: 403 NATIVE_SENDING_DISABLED when the organization does not, 404 when the brand has no sending domain set up.

**Required scope:** `lists:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.lists.subscribe({
    clientId: "clientId",
    listId: "listId",
    email: "email",
    consent: {
        source: "source"
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.Subscribe` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ListsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.lists.<a href="/src/api/resources/lists/client/Client.ts">subscribeBulk</a>({ ...params }) -> Nexmail.BulkSubscribeResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

The single subscribe, for up to 100 people in one call, each with a result of their own in request order. The list's opt-in setting applies to everyone (pending and a confirmation email on a double opt-in list; there is no skip). Idempotent per person: someone already subscribed comes back already_subscribed with nothing written, and a pending person is not emailed again within 24 hours, so a retried call is safe. An address given twice is handled once. A person whose profile cannot be written (properties past the per-profile bounds) comes back failed, and the others are still subscribed. Each person may carry their own consent proof; the call's consent applies to the rest. Requires the brand to send through nexmail: 403 NATIVE_SENDING_DISABLED when the organization does not, 404 when the brand has no sending domain set up.

**Required scope:** `lists:write`  
**Rate limit:** This endpoint is expensive to serve and is metered more tightly than ordinary reads and writes. The budget is shared across every key in your organization. Read the `X-RateLimit-*` response headers for your current allowance.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.lists.subscribeBulk({
    clientId: "clientId",
    listId: "listId",
    profiles: [{
            email: "email"
        }],
    consent: {
        source: "source"
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.BulkSubscribe` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ListsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.lists.<a href="/src/api/resources/lists/client/Client.ts">members</a>({ ...params }) -> core.Page&lt;Nexmail.ListMember, Nexmail.ListMembersResponse&gt;</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Members of the list with their status (subscribed, pending or unsubscribed), oldest first, a page at a time: pass the response's nextCursor as cursor for the next page. Members who join during paging appear on a later page. Requires the brand to send through nexmail: 403 NATIVE_SENDING_DISABLED when the organization does not, 404 when the brand has no sending domain set up.

**Required scope:** `lists:read`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const pageableResponse = await client.lists.members({
    clientId: "clientId",
    listId: "listId"
});
for await (const item of pageableResponse) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.lists.members({
    clientId: "clientId",
    listId: "listId"
});
while (page.hasNextPage()) {
    page = await page.getNextPage();
}

// You can also access the underlying response
const response = page.response;

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.MembersListsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ListsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.lists.<a href="/src/api/resources/lists/client/Client.ts">unsubscribe</a>({ ...params }) -> Nexmail.UnsubscribeResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Removes every profile of the brand with this email (case-insensitive) from the list, with a consent record per change. Other lists and the brand-wide email consent are unchanged. not_subscribed means nothing changed. Requires the brand to send through nexmail: 403 NATIVE_SENDING_DISABLED when the organization does not, 404 when the brand has no sending domain set up.

**Required scope:** `lists:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.lists.unsubscribe({
    clientId: "clientId",
    listId: "listId",
    email: "email"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.Unsubscribe` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ListsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## Events
<details><summary><code>client.events.<a href="/src/api/resources/events/client/Client.ts">create</a>({ ...params }) -> Nexmail.EventResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates or updates the profile like POST /profiles (userId, email or externalId required), stores the event, and starts every live flow triggered by this metric for that profile if it consents to email marketing. Send a uniqueId to make retries safe: the same uniqueId is stored once and starts flows once. Refused with 422: a metric name nexmail writes itself (email engagement, bounces, subscribes, unsubscribes), or a new name once the brand already sends 200 distinct names. 'Placed Order' and the other commerce metrics are read as orders, product views, carts and checkouts by analytics. Requires the brand to send email or push through nexmail: 403 NATIVE_SENDING_DISABLED when it does neither, 404 when it sends email and has no sending domain set up.

**Required scope:** `events:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.events.create({
    clientId: "clientId",
    metric: "metric",
    profile: {}
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.Event` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `EventsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## SendingDomains
<details><summary><code>client.sendingDomains.<a href="/src/api/resources/sendingDomains/client/Client.ts">getSendingDomain</a>({ ...params }) -> Nexmail.SendingDomainResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

The domain, sender, verification status and sending state, with the DNS records to add and each record's status as of the last check, and whether a DMARC record covers the domain (its own, inherited from the organizational domain, or missing). sendingDomain is null until one is set up. 403 NATIVE_SENDING_DISABLED when the brand does not send through nexmail; 404 not_found for a brand the key cannot reach.

**Required scope:** `domains:read` or `domains:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sendingDomains.getSendingDomain({
    clientId: "clientId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.GetSendingDomainSendingDomainsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SendingDomainsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.sendingDomains.<a href="/src/api/resources/sendingDomains/client/Client.ts">setUpSendingDomain</a>({ ...params }) -> Nexmail.SendingDomainResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Sets up the domain and sender and returns the DNS records to add: one DKIM TXT record, an MX and an SPF TXT record at send.<domain>, and a recommended DMARC TXT record (skip it when the domain or its parent already has one; two DMARC records break both). Idempotent: the same domain again keeps its DKIM key and verification and updates the sender. A different domain replaces the current one and restarts verification. Verification then runs on its own every five minutes for 72 hours; POST /sending-domain/verify checks now. Errors: 400 invalid_request (details.reason invalid_domain or invalid_sender), 409 conflict (details.reason sending_domain_taken when another brand uses the domain, sends_in_progress when changing the domain while sends are queued), 503 service_unavailable (details.reason sending_domain_provider_error). Changes need the domains:write scope and a key minted by a member allowed to manage domains (403 forbidden otherwise). 403 NATIVE_SENDING_DISABLED when the brand does not send through nexmail; 404 not_found for a brand the key cannot reach.

**Required scope:** `domains:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sendingDomains.setUpSendingDomain({
    clientId: "clientId",
    domain: "domain",
    fromAddress: "fromAddress",
    fromName: "fromName"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.SetupSendingDomain` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SendingDomainsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.sendingDomains.<a href="/src/api/resources/sendingDomains/client/Client.ts">verifySendingDomain</a>({ ...params }) -> Nexmail.SendingDomainResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Checks every record now and returns each one's status, plus the DMARC lookup. A failed domain starts over with a fresh 72 hours. Checks within 20 seconds of the last one return that result. DMARC never holds verification back. Errors: 404 not_found (details.reason sending_domain_not_found), 503 service_unavailable (details.reason sending_domain_provider_error). Changes need the domains:write scope and a key minted by a member allowed to manage domains (403 forbidden otherwise). 403 NATIVE_SENDING_DISABLED when the brand does not send through nexmail; 404 not_found for a brand the key cannot reach.

**Required scope:** `domains:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sendingDomains.verifySendingDomain({
    clientId: "clientId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.VerifySendingDomainSendingDomainsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SendingDomainsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.sendingDomains.<a href="/src/api/resources/sendingDomains/client/Client.ts">getClickTrackingDomain</a>({ ...params }) -> Nexmail.ClickTrackingStateResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Whether custom click tracking domains are offered (available), the CNAME target, the suggested host (click.<sending domain>), the host links use right now, and the domain with its status, the record to add and what is wrong when it is stuck. A pending domain is checked again when last checked over a minute ago. 403 NATIVE_SENDING_DISABLED when the brand does not send through nexmail; 404 not_found for a brand the key cannot reach.

**Required scope:** `domains:read` or `domains:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sendingDomains.getClickTrackingDomain({
    clientId: "clientId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.GetClickTrackingDomainSendingDomainsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SendingDomainsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.sendingDomains.<a href="/src/api/resources/sendingDomains/client/Client.ts">setUpClickTrackingDomain</a>({ ...params }) -> Nexmail.ClickTrackingDomainResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Needs a verified sending domain. Uses click.<sending domain> unless another subdomain is given; idempotent for the same host. Returns the one CNAME record to add. It must be DNS only (not proxied), and CAA records, if the domain has any, must allow amazon.com. Links switch over only after DNS, the certificate and an HTTPS check pass, within 72 hours. Errors: 400 invalid_request (details.reason invalid_hostname), 404 not_found (details.reason sending_domain_not_found), 409 conflict (details.reason sending_domain_not_verified, click_tracking_domain_exists or click_tracking_domain_taken), 503 service_unavailable (details.reason click_tracking_unavailable where the feature is not offered). Changes need the domains:write scope and a key minted by a member allowed to manage domains (403 forbidden otherwise). 403 NATIVE_SENDING_DISABLED when the brand does not send through nexmail; 404 not_found for a brand the key cannot reach.

**Required scope:** `domains:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sendingDomains.setUpClickTrackingDomain({
    clientId: "clientId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.SetupClickTrackingDomain` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SendingDomainsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.sendingDomains.<a href="/src/api/resources/sendingDomains/client/Client.ts">removeClickTrackingDomain</a>({ ...params }) -> Nexmail.ClickTrackingDomainResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Links and opens in new mail go back to the default tracking domain first, then the domain is marked removed. Links in mail already sent keep working. Returns the domain with status removed (or removing while the switch back is retried). Errors: 404 not_found (details.reason click_tracking_domain_not_found), 503 service_unavailable (details.reason click_tracking_unavailable, or click_tracking_reset_failed when the switch back failed; it is retried). Changes need the domains:write scope and a key minted by a member allowed to manage domains (403 forbidden otherwise). 403 NATIVE_SENDING_DISABLED when the brand does not send through nexmail; 404 not_found for a brand the key cannot reach.

**Required scope:** `domains:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sendingDomains.removeClickTrackingDomain({
    clientId: "clientId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.RemoveClickTrackingDomainSendingDomainsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SendingDomainsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.sendingDomains.<a href="/src/api/resources/sendingDomains/client/Client.ts">recheckClickTrackingDomain</a>({ ...params }) -> Nexmail.ClickTrackingDomainResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Moves a pending domain along without waiting for the five-minute check. A failed domain starts over with a fresh 72 hours; an active one runs its HTTPS check. Errors: 404 not_found (details.reason click_tracking_domain_not_found), 503 service_unavailable (details.reason click_tracking_unavailable). Changes need the domains:write scope and a key minted by a member allowed to manage domains (403 forbidden otherwise). 403 NATIVE_SENDING_DISABLED when the brand does not send through nexmail; 404 not_found for a brand the key cannot reach.

**Required scope:** `domains:write`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sendingDomains.recheckClickTrackingDomain({
    clientId: "clientId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.RecheckClickTrackingDomainSendingDomainsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SendingDomainsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## Messages
<details><summary><code>client.messages.<a href="/src/api/resources/messages/client/Client.ts">send</a>({ ...params }) -> Nexmail.AcceptedSendResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Sends a push, an email, or both, to one person or to a list: a receipt, a login code, a new comment. Name people by email, by your own userId, or by both. It is accepted at once and sent within seconds; each person on each channel is a message of its own, to follow with GET /messages/{messageId}, GET /sends/{sendId} or the message.* webhooks. Someone who cannot be reached fails alone: their message comes back failed, with the reason, and the others go out. An address that bounced or complained is not sent to. A marketing unsubscribe does not stop these messages, so do not send marketing here. Send an Idempotency-Key to make retries safe.

**Required scope:** `messages:send`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.messages.send({
    clientId: "clientId",
    to: {}
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.SendMessagesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MessagesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.messages.<a href="/src/api/resources/messages/client/Client.ts">sendBatch</a>({ ...params }) -> Nexmail.AcceptedSendsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

For content that differs per person: up to 100 sends, each as in POST /messages, and up to 1,000 people in all. The answer has one result per send, in your order. A malformed one refuses the whole request, and nothing is sent.

**Required scope:** `messages:send`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.messages.sendBatch({
    clientId: "clientId",
    sends: [{
            to: {}
        }]
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.SendMessageBatch` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MessagesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.messages.<a href="/src/api/resources/messages/client/Client.ts">estimate</a>({ ...params }) -> Nexmail.SendEstimateResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Takes the body of POST /messages and answers how many people each channel would reach, and why it would not reach the rest. Nothing is sent or stored.

**Required scope:** `messages:send`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.messages.estimate({
    clientId: "clientId",
    to: {}
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.EstimateMessagesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MessagesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.messages.<a href="/src/api/resources/messages/client/Client.ts">get</a>({ ...params }) -> Nexmail.MessageResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

How far one message to one person got. Messages are kept for 30 days.

**Required scope:** `messages:send`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.messages.get({
    clientId: "clientId",
    messageId: "messageId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.GetMessagesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MessagesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.messages.<a href="/src/api/resources/messages/client/Client.ts">getSend</a>({ ...params }) -> Nexmail.SendTotalsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

How many of one request's messages were sent, opened, failed and so on, per channel, and why they failed. Kept for 30 days.

**Required scope:** `messages:send`
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.messages.getSend({
    clientId: "clientId",
    sendId: "sendId"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Nexmail.GetSendMessagesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MessagesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

