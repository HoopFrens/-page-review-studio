import { createHash, timingSafeEqual } from "node:crypto";
import { editorialServices } from "@/lib/editorial-services";

const headers = {
  "Cache-Control": "private, no-store, max-age=0",
  "X-Robots-Tag": "noindex, nofollow, noarchive, nosnippet",
  "Referrer-Policy": "no-referrer",
  "Vary": "Authorization",
};

function invited(request: Request) {
  const digest = process.env.EDITORIAL_INVITATION_SHA256?.trim();
  const token = request.headers.get("authorization")?.match(/^Bearer ([A-Za-z0-9_-]{43})$/)?.[1];
  if (!token || !digest || !/^[a-f0-9]{64}$/i.test(digest)) return false;
  return timingSafeEqual(createHash("sha256").update(token).digest(), Buffer.from(digest, "hex"));
}

// Only send a complete rate sheet. A missing price must never imply a free service.
export async function POST(request: Request) {
  if (!invited(request)) return new Response(null, { status: 404, headers });

  try {
    const prices = JSON.parse(process.env.EDITORIAL_RATE_CARD ?? "{}");
    const services = editorialServices.map(({ id, number, name, includes, deliverables, ideal, notes }) => {
      const { investment, priceNote } = prices[id];
      if (typeof investment !== "string" || !investment.trim() ||
          typeof priceNote !== "string" || !priceNote.trim()) {
        throw new Error("Incomplete rate sheet");
      }
      return { id, number, name, includes, deliverables, ideal, notes, investment, priceNote };
    });
    return Response.json(services, { headers });
  } catch {
    return new Response(null, { status: 503, headers });
  }
}
