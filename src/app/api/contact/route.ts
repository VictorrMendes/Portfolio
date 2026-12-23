const EMAILJS_ENDPOINT = "https://api.emailjs.com/api/v1.0/email/send";

type ContactPayload = {
  user_name?: unknown;
  user_email?: unknown;
  message?: unknown;
  website?: unknown; // honeypot: campo escondido que só robôs preenchem
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;
// ponytail: contador em memória, por instância. Em serverless o limite é aproximado; use Upstash/Redis se o abuso persistir.
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 1000) for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  return recent.length > LIMIT;
}

function isNonEmptyString(value: unknown, maxLength: number): value is string {
  return typeof value === "string" && value.trim().length > 0 && value.length <= maxLength;
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Corpo da requisição inválido." }, { status: 400 });
  }

  const { user_name, user_email, message, website } = body;

  // Robô preencheu o honeypot: responde sucesso sem enviar nada, para não dar pista.
  if (typeof website === "string" && website.length > 0) return Response.json({ ok: true });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) {
    return Response.json({ error: "Muitas tentativas. Tente novamente em alguns minutos." }, { status: 429 });
  }

  if (
    !isNonEmptyString(user_name, 200) ||
    !isNonEmptyString(user_email, 200) ||
    !EMAIL_RE.test(user_email.trim()) ||
    !isNonEmptyString(message, 5000)
  ) {
    return Response.json({ error: "Preencha nome, email e mensagem." }, { status: 400 });
  }

  const serviceId = process.env.EMAILJS_SERVICE_ID;
  const templateId = process.env.EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.EMAILJS_PUBLIC_KEY;
  const privateKey = process.env.EMAILJS_PRIVATE_KEY;

  if (!serviceId || !templateId || !publicKey || !privateKey) {
    return Response.json({ error: "Envio de email não configurado." }, { status: 500 });
  }

  const res = await fetch(EMAILJS_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      accessToken: privateKey,
      template_params: { user_name, user_email, message },
    }),
  });

  if (!res.ok) {
    console.error("EmailJS send failed:", res.status, await res.text());
    return Response.json({ error: "Falha ao enviar a mensagem." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
