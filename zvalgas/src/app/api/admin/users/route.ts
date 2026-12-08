import { allUsers, deleteUsers } from "@/lib/store";
import { json, me, unauthorized } from "@/lib/session";

export const dynamic = "force-dynamic";

const forbidden = () => json({ error: "Tik platformos savininkui." }, 403);

export async function GET(request: Request) {
  const who = await me(request).catch(() => null);
  if (!who) return unauthorized();
  if (!who.admin) return forbidden();
  return json({ me: who.id, users: await allUsers() });
}

export async function POST(request: Request) {
  const who = await me(request).catch(() => null);
  if (!who) return unauthorized();
  if (!who.admin) return forbidden();
  const body = (await request.json().catch(() => null)) as { delete?: unknown } | null;
  const ids = Array.isArray(body?.delete) ? body.delete.filter((x): x is string => typeof x === "string").slice(0, 500) : [];
  if (!ids.length) return json({ error: "Nieko nepažymėta." }, 400);
  const r = await deleteUsers(ids, who.id);
  return json({ ok: true, ...r, users: await allUsers(), deleted: r.users });
}
