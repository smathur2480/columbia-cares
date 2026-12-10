import { json } from "../_lib/auth.js";
const MAX = 12000;
const clean = (v, n=3000) => String(v ?? "").trim().slice(0,n);
export async function onRequestPost({request, env}) {
  if (!env.DB) return json({error:"Submission service is not configured yet."}, 503);
  if (!request.headers.get("content-type")?.includes("application/json")) return json({error:"Expected a form submission."}, 415);
  const raw = await request.text();
  if (raw.length > MAX) return json({error:"Submission is too long."}, 413);
  let d; try { d = JSON.parse(raw); } catch { return json({error:"Invalid submission."}, 400); }
  if (clean(d.websiteConfirmation, 100)) return json({ok:true}); // honeypot
  const organization=clean(d.organization,180), contactName=clean(d.contactName,120), contactEmail=clean(d.contactEmail,254), submissionType=clean(d.submissionType,80);
  if (!organization || !contactName || !contactEmail || !submissionType || !d.permission) return json({error:"Please complete all required fields."}, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) return json({error:"Please enter a valid contact email."}, 400);
  const website=clean(d.website,500);
  if (website && !/^https:\/\//i.test(website)) return json({error:"Website links must begin with https://"}, 400);
  const id=crypto.randomUUID();
  await env.DB.prepare(`INSERT INTO submissions (id, organization, website, contact_name, contact_email, target_organization, address, submission_type, services, donations, volunteer, details, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', datetime('now'))`)
    .bind(id, organization, website, contactName, contactEmail, clean(d.targetOrganization,180), clean(d.address,500), submissionType, clean(d.services), clean(d.donations), clean(d.volunteer), clean(d.details)).run();
  return json({ok:true, id}, 201);
}
