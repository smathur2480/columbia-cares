import { json, requireAdmin } from "../../_lib/auth.js";
export async function onRequestGet({request,env}) {
  if (!await requireAdmin(request,env)) return json({error:"Unauthorized"},401);
  const result = await env.DB.prepare(`SELECT id, organization, website, contact_name, contact_email, target_organization, address, submission_type, services, donations, volunteer, details, status, created_at FROM submissions WHERE status='pending' ORDER BY created_at ASC LIMIT 200`).all();
  return json({submissions:result.results || []});
}
