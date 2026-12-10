import { json } from "../_lib/auth.js";
export async function onRequestGet({env}) {
  if (!env.DB) return json({organizations:[]});
  const result = await env.DB.prepare(`SELECT organization, website, address, services, details FROM submissions WHERE status='approved' AND submission_type='New organization listing' ORDER BY created_at DESC LIMIT 100`).all();
  const organizations = (result.results || []).map(row => ({name:row.organization, type:'outreach', desc:row.services || row.details || 'Community-submitted organization listing. Contact the organization for current program information.', pop:'See organization website for eligibility and populations served', where:row.address || 'Columbia / Midlands', url:row.website || '#', source:'Community-submitted · reviewed'}));
  return json({organizations});
}
