import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

// If the two Supabase keys are not set yet, Munim runs in "echo mode" and just repeats your message.
const hasDb = Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
const supabase = hasDb ? createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY) : null;

function reply(text) {
  const safe = String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><Response><Message>${safe}</Message></Response>`,
    { headers: { "Content-Type": "text/xml" } }
  );
}

const HELP = "Try: 'sold 20 samosa 200', 'spent 500 oil', or 'today'.";

function parse(msg) {
  const t = msg.trim().toLowerCase().replace(/\s+/g, " ");
  if (/^(today|total|how much today\??|hisab)$/.test(t)) return { kind: "summary" };
  if (/^(help|hi|hello|start)$/.test(t)) return { kind: "help" };
  let m = t.match(/^sold (\d+(?:\.\d+)?) ([a-z ]+?) (?:for |rs )?(\d+(?:\.\d+)?)$/);
  if (m) return { kind: "sale", qty: Number(m[1]), item: m[2].trim(), amount: Number(m[3]) };
  m = t.match(/^(?:spent|expense|paid) (?:rs )?(\d+(?:\.\d+)?) (?:on |for )?([a-z ]+)$/);
  if (m) return { kind: "expense", qty: null, item: m[2].trim(), amount: Number(m[1]) };
  return null;
}

// Midnight in India time (the shop owner's day), as a UTC timestamp
function startOfTodayIST() {
  const offset = 5.5 * 60 * 60 * 1000;
  const ist = new Date(Date.now() + offset);
  ist.setUTCHours(0, 0, 0, 0);
  return new Date(ist.getTime() - offset).toISOString();
}

export async function GET() {
  return new Response(hasDb ? "Munim is running (database connected)." : "Munim is running (echo mode).");
}

export async function POST(req) {
  const form = await req.formData();
  const body = String(form.get("Body") ?? "");
  const phone = String(form.get("From") ?? "unknown");

  if (!hasDb) return reply(`Munim got: ${body}`);

  const p = parse(body);
  if (!p) return reply(`Sorry, I didn't get that. ${HELP}`);
  if (p.kind === "help") return reply(`Hi! I'm Munim, your shop's bookkeeper. ${HELP}`);

  if (p.kind === "summary") {
    const { data, error } = await supabase
      .from("entries")
      .select("kind, amount")
      .eq("phone", phone)
      .gte("created_at", startOfTodayIST());
    if (error) return reply("Something went wrong reading your data. Try again in a minute.");
    const rows = data ?? [];
    const sales = rows.filter((r) => r.kind === "sale").reduce((s, r) => s + Number(r.amount), 0);
    const spent = rows.filter((r) => r.kind === "expense").reduce((s, r) => s + Number(r.amount), 0);
    return reply(`Today: sales Rs ${sales}, expenses Rs ${spent}, profit Rs ${sales - spent}.`);
  }

  const { error } = await supabase
    .from("entries")
    .insert({ phone, kind: p.kind, item: p.item, qty: p.qty, amount: p.amount });
  if (error) return reply("Could not save that, please try again.");

  return reply(
    p.kind === "sale"
      ? `Saved sale: ${p.qty} ${p.item} for Rs ${p.amount}.`
      : `Saved expense: Rs ${p.amount} on ${p.item}.`
  );
}
