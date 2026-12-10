import { json, requireAdmin } from "../../../_lib/auth.js";
export async function onRequestPatch({request,env,params}) {
  if (!await requireAdmin(request,env)) return json({error:"Unauthorized"},401);
  let body; try { body=await request.json(); } catch { return json({error:"Invalid request"},400); }
  const status=body.status;
  if (!['approved','rejected'].includes(status)) return json({error:"Status must be approved or rejected."},400);
  const result=await env.DB.prepare(`UPDATE submissions SET status=?, reviewed_at=datetime('now') WHERE id=? AND status='pending'`).bind(status,params.id).run();
  if (!result.meta?.changes) return json({error:"Submission not found or already reviewed."},404);
  return json({ok:true,status});
}
