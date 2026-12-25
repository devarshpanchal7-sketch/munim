import { POST as askMunim } from "../whatsapp/route";

export const dynamic = "force-dynamic";

// Telegram version of Munim. It uses the same bookkeeping logic as the WhatsApp route,
// so both channels save entries and answer in exactly the same way.

function plainText(xml) {
  const m = xml.match(/<Message>([\s\S]*)<\/Message>/);
  return (m ? m[1] : "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
}

export async function GET() {
  return new Response("Munim for Telegram is running.");
}

export async function POST(req) {
  const update = await req.json().catch(() => null);
  const chatId = update?.message?.chat?.id;
  const text = update?.message?.text;
  if (!chatId || !text) return new Response("ok");

  // Telegram commands look like /start or /today, so drop the slash
  const form = new FormData();
  form.set("Body", text.replace(/^\/(\w+)(@\w+)?/, "$1"));
  form.set("From", `telegram:${chatId}`);
  const answer = await askMunim(new Request(req.url, { method: "POST", body: form }));

  // Telegram sends whatever message we return here
  return Response.json({ method: "sendMessage", chat_id: chatId, text: plainText(await answer.text()) });
}
