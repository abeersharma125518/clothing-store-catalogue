import { NextResponse } from "next/server";
import { z } from "zod";
import { contactTopics } from "@/lib/contact";
import { clientKey, rateLimit } from "@/lib/rate-limit";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(80),
  email: z.string().trim().toLowerCase().email("Enter a valid email address.").max(160),
  topic: z.enum(contactTopics),
  orderNumber: z.string().trim().max(40).optional().default(""),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more so we can help.")
    .max(2000, "Please keep your message under 2,000 characters."),
  // Honeypot — real people never fill this in.
  website: z.string().max(0).optional().default(""),
});

type Failure = {
  error: string;
  fields?: Record<string, string>;
};

function fail(message: string, fields?: Record<string, string>, status = 400) {
  const body: Failure = { error: message };
  if (fields) body.fields = fields;
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const limit = rateLimit(`contact:${clientKey(request)}`, {
    limit: 4,
    windowMs: 15 * 60 * 1000,
  });
  if (!limit.ok) {
    return fail("Too many messages. Please try again in a little while.", undefined, 429);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return fail("We couldn't read that request. Please try again.");
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path.join(".");
      if (key && !fields[key]) fields[key] = issue.message;
    }
    return fail("Please check the highlighted fields.", fields);
  }

  if (parsed.data.website) {
    // Silently accept honeypot traffic so bots don't learn anything.
    return NextResponse.json(
      { ok: true, message: "Thanks — your note has been received." },
      { headers: { "Cache-Control": "no-store" } },
    );
  }

  const reference = `KAI-HELP-${crypto.randomUUID().replace(/-/g, "").slice(0, 6).toUpperCase()}`;

  return NextResponse.json(
    {
      ok: true,
      reference,
      message: `Thanks, ${parsed.data.name.split(" ")[0]}. Your note is with the studio — we usually reply within one business day.`,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export function GET() {
  return NextResponse.json(
    { error: "Use POST to send a message." },
    { status: 405, headers: { Allow: "POST" } },
  );
}
