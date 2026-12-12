// The two read-only tools the agent may use. Both answer from prices Agorantis already holds, each with its proof
// link and check time. Nothing here buys, checks a store live or changes an account.

export const TOOLS = [
  {
    name: "cheapest",
    description: "A product across every store of a country, cheapest first. Each offer has price, currency, stock, checked_at and receipt_url (the proof).",
    input_schema: {
      type: "object",
      properties: {
        product: { type: "string", description: "Product name, brand and size, or a barcode" },
        country: { type: "string", description: "Two-letter country code, such as US or EG" },
      },
      required: ["product", "country"],
    },
  },
  {
    name: "price_at",
    description: "A product at one store (its domain, such as store.example), with its proof and check time.",
    input_schema: {
      type: "object",
      properties: {
        product: { type: "string" },
        shop: { type: "string", description: "The store's domain" },
      },
      required: ["product", "shop"],
    },
  },
];

const MAX_TEXT = 200;
const MAX_OFFERS = 10;

/** Keeps only the fields the agent needs, and cuts store-written text short, so a store page cannot smuggle long
 *  instructions into the conversation. */
export function slim(answer) {
  const cut = (v) => (typeof v === "string" ? v.slice(0, MAX_TEXT) : v);
  const offers = Array.isArray(answer?.offers) ? answer.offers : answer?.offer ? [answer.offer] : [];
  return {
    offers: offers.slice(0, MAX_OFFERS).map((o) => ({
      shop: cut(o.shop),
      title: cut(o.title),
      price: o.price,
      currency: cut(o.currency),
      in_stock: o.in_stock ?? o.stock ?? null,
      checked_at: cut(o.checked_at),
      receipt_url: cut(o.receipt_url),
    })),
  };
}

/** Runs one tool call against Agorantis. Only the two tools above are allowed. */
export async function runTool(client, name, input) {
  if (name === "cheapest") return slim(await client.cheapest({ product: String(input.product), country: String(input.country) }));
  if (name === "price_at") return slim(await client.priceAt({ product: String(input.product), shop: String(input.shop) }));
  throw new Error(`Unknown tool: ${name}`);
}
