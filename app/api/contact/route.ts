import { NextResponse } from "next/server";
import { clientIp, rateLimited, readBody } from "@/lib/http";
import { addMessage, getContent } from "@/lib/store";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const text = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(request: Request) {
  if (rateLimited(`contact:${clientIp(request)}`, 5, 10 * 60 * 1000)) {
    return NextResponse.json(
      { error: "Too many messages from this connection. Try again in a few minutes." },
      { status: 429 },
    );
  }

  const body = await readBody(request);

  // Hidden field real visitors never fill in. Bots get a quiet success.
  if (text(body.website, 200)) return NextResponse.json({ ok: true }, { status: 201 });

  const name = text(body.name, 100);
  const email = text(body.email, 200);
  const phone = text(body.phone, 30);
  const company = text(body.company, 150);
  const scope = text(body.scope ?? body.interest ?? body.product, 100);
  const message = text(body.message, 4000);

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Enter your full name.";
  if (!EMAIL.test(email)) errors.email = "Enter a valid email address.";
  if (phone && !/^[+\d][\d\s().-]{5,}$/.test(phone)) errors.phone = "Enter a valid phone number, or leave it empty.";
  if (message.length < 10) errors.message = "Write at least a sentence so we know how to help.";
  if (Object.keys(errors).length) {
    return NextResponse.json({ error: "Check the highlighted fields.", errors }, { status: 400 });
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    return NextResponse.json({ error: "Messages are temporarily unavailable. Please email us directly." }, { status: 503 });
  }

  let providerResponse: Response;
  try {
    providerResponse = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: accessKey,
        from_name: "Dorefin AI Website",
        subject: `New Technical Brief: ${name} (${company})`,
        replyto: email,
        name,
        email,
        company,
        scope,
        message,
      }),
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    return NextResponse.json({ error: "Could not send your message. Please try again or email us directly." }, { status: 502 });
  }

  const providerBody = await providerResponse.json().catch(() => ({}));
  if (!providerResponse.ok || providerBody.success === false) {
    console.error("contact: Web3Forms rejected a message", providerBody.message ?? providerResponse.status);
    return NextResponse.json({ error: "Could not send your message. Please try again or email us directly." }, { status: 502 });
  }

  const { interests } = (await getContent()).contact;
  const picked = text(body.interest ?? scope, 100);
  // Compare ignoring the old "Vartmaan" spelling, so saved admin lists written before the rename still match.
  const canon = (v: string) => v.toLowerCase().replace("vartmaan", "vartamaan");
  const interest = interests.find((i) => canon(i) === canon(picked)) ?? (interests.at(-1) ?? "");

  try {
    await addMessage({ name, email, phone, company, interest, message });
  } catch (error) {
    console.error("contact: could not save message", error);
    return NextResponse.json(
      { error: "The message could not be saved. Try again, or email us directly." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
