// app/api/scan/route.js
// -----------------------------------------------------------------------------
// Server-side OCR endpoint. The browser sends a receipt photo; this calls Gemini
// with your SECRET key and returns clean structured items + a discount + total.
// -----------------------------------------------------------------------------

const SCHEMA = {
  type: "object",
  properties: {
    items: {
      type: "array",
      items: {
        type: "object",
        properties: {
          name: { type: "string" },
          quantity: { type: "integer" },
          price: { type: "number" },
        },
        required: ["name", "quantity", "price"],
      },
    },
    discount: { type: "number" },
    total: { type: "number" },
    currency: { type: "string" },
  },
  required: ["items"],
};

const PROMPT = `You are reading a restaurant receipt (often from Lebanon).
Extract EVERY ordered line item, in order, exactly as printed.

For each item return:
- name: the item name as printed
- quantity: the count at the START of the line (use 1 if there is none)
- price: the item's LINE TOTAL as a plain number ONLY — strip currency symbols,
  thousands separators, and trailing letters. ("639,000.00L" -> 639000, "7.10" -> 7.10)

CURRENCY: a line may show the price in TWO currencies (a US dollar amount like 7.10
and a lira amount like 639,000.00L). When both appear, ALWAYS use the US DOLLAR amount
— the smaller number with a decimal point — and do this consistently for every item,
the discount, and the total. If only one currency is shown, use it.

Do NOT return these as items: subtotal, total, tax, VAT, service charge, DISCOUNT,
tip, change, item count, or any other summary line.

Also return:
- discount: the total amount SUBTRACTED from the bill by any discount line, as a
  POSITIVE number (0 if there is no discount). Follow the same currency rule.
- total: the printed grand total as a plain number.
- currency: "USD" or "LL" — the currency you used for the numbers above.

CHECK before answering: (sum of all item prices) minus discount should equal the total.
If it doesn't, re-examine the numbers — a mismatch is usually one misread digit.
Read every digit carefully. Do not drop, add, or round any digit.`;

export async function POST(req) {
  try {
    const { imageBase64, mimeType } = await req.json();

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return Response.json({ error: "GEMINI_API_KEY is not set. Add it to .env.local and restart." }, { status: 500 });
    }
    if (!imageBase64) {
      return Response.json({ error: "No image received." }, { status: 400 });
    }

    const body = {
      contents: [
        {
          parts: [
            { text: PROMPT },
            { inline_data: { mime_type: mimeType || "image/jpeg", data: imageBase64 } },
          ],
        },
      ],
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: SCHEMA,
      },
    };

    const res = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify(body),
      }
    );

    const data = await res.json();
    if (!res.ok) {
      return Response.json({ error: data?.error?.message || "The OCR request failed." }, { status: 500 });
    }

    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      return Response.json({ error: "Could not read the receipt clearly. Try a sharper, flatter photo." }, { status: 502 });
    }

    return Response.json(parsed);
  } catch (e) {
    return Response.json({ error: String(e?.message || e) }, { status: 500 });
  }
}