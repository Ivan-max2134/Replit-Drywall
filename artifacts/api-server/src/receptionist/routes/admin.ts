import { Router, type IRouter } from "express";
import { requireAdminToken } from "../../middlewares/adminAuth.js";
import { getLeads } from "../services/leadService.js";

const router: IRouter = Router();

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function statusBadge(status: string): string {
  const colors: Record<string, string> = {
    qualified: "#22c55e",
    partial: "#f59e0b",
    spam: "#ef4444",
    human_requested: "#3b82f6",
    abandoned: "#6b7280",
  };
  const color = colors[status] || "#6b7280";
  return `<span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:12px;font-weight:600;color:#fff;background:${color}">${escapeHtml(status)}</span>`;
}

router.get("/admin/leads", requireAdminToken, async (_req, res) => {
  try {
    const leads = await getLeads();

    const rows = leads
      .map((lead) => {
        const created = lead.createdAt
          ? new Date(lead.createdAt).toLocaleString("en-US", {
              timeZone: "America/Denver",
              month: "short",
              day: "numeric",
              hour: "numeric",
              minute: "2-digit",
            })
          : "—";
        const detailId = `detail-${lead.leadId}`;
        const email = lead.email ? escapeHtml(lead.email) : "—";
        const transcript = lead.callTranscript
          ? escapeHtml(lead.callTranscript.slice(0, 500))
          : "No transcript";
        const summary = lead.callSummary
          ? escapeHtml(lead.callSummary)
          : "No summary";

        return `<tr>
          <td>${escapeHtml(lead.fullName || lead.firstName || "—")}</td>
          <td>${escapeHtml(lead.phoneNumber || "—")}</td>
          <td>${escapeHtml(lead.city || "—")}</td>
          <td>${escapeHtml(lead.serviceNameSpoken || "—")}</td>
          <td>${escapeHtml(lead.desiredTimeline || "—")}</td>
          <td>${escapeHtml(lead.preferredContactMethod || "—")}</td>
          <td>${statusBadge(lead.callStatus)}</td>
          <td>${created}</td>
          <td><button onclick="document.getElementById('${detailId}').style.display=document.getElementById('${detailId}').style.display==='none'?'table-row':'none'" style="color:#3b82f6;background:none;border:none;cursor:pointer;font-size:14px">Details</button></td>
        </tr>
        <tr id="${detailId}" style="display:none">
          <td colspan="9" style="background:#f8fafc;padding:16px">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:800px">
              <div><strong>Email:</strong> ${email}</div>
              <div><strong>Caller ID:</strong> ${escapeHtml(lead.callerIdNumber || "—")}</div>
              <div><strong>Phone Confirmed:</strong> ${lead.phoneConfirmed ? "Yes" : "No"}</div>
              <div><strong>Lead Source:</strong> ${escapeHtml(lead.leadSource)}</div>
              <div><strong>Spam:</strong> ${lead.spamFlag ? "Yes" : "No"}</div>
              <div><strong>Retell Call ID:</strong> ${escapeHtml(lead.retellCallId || "—")}</div>
            </div>
            <div style="margin-top:12px"><strong>Project Description:</strong><br><span style="white-space:pre-wrap">${escapeHtml(lead.projectDescriptionRaw || "—")}</span></div>
            <div style="margin-top:12px"><strong>Summary:</strong><br><pre style="white-space:pre-wrap;font-family:inherit;margin:4px 0">${summary}</pre></div>
            <div style="margin-top:12px"><strong>Transcript:</strong><br><pre style="white-space:pre-wrap;font-family:inherit;margin:4px 0;max-height:200px;overflow-y:auto">${transcript}</pre></div>
          </td>
        </tr>`;
      })
      .join("");

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Phone Leads — Immaculate Drywall Repair</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #f1f5f9; color: #1e293b; padding: 24px; }
    h1 { font-size: 24px; margin-bottom: 4px; }
    .subtitle { font-size: 14px; color: #64748b; margin-bottom: 24px; }
    .stats { display: flex; gap: 16px; margin-bottom: 24px; flex-wrap: wrap; }
    .stat { background: #fff; border-radius: 8px; padding: 16px 24px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); min-width: 120px; }
    .stat-value { font-size: 28px; font-weight: 700; }
    .stat-label { font-size: 12px; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; }
    table { width: 100%; border-collapse: collapse; background: #fff; border-radius: 8px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
    th { background: #0f172a; color: #fff; padding: 12px 16px; text-align: left; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; }
    td { padding: 12px 16px; border-bottom: 1px solid #e2e8f0; font-size: 14px; }
    tr:hover td { background: #f8fafc; }
    a { text-decoration: none; }
    a:hover { text-decoration: underline; }
    .empty { text-align: center; padding: 48px; color: #94a3b8; }
  </style>
</head>
<body>
  <h1>Phone Leads</h1>
  <p class="subtitle">Immaculate Drywall Repair — AI Receptionist (Claire)</p>
  <div class="stats">
    <div class="stat"><div class="stat-value">${leads.length}</div><div class="stat-label">Total Leads</div></div>
    <div class="stat"><div class="stat-value">${leads.filter((l) => l.callStatus === "qualified").length}</div><div class="stat-label">Qualified</div></div>
    <div class="stat"><div class="stat-value">${leads.filter((l) => l.callStatus === "partial").length}</div><div class="stat-label">Partial</div></div>
    <div class="stat"><div class="stat-value">${leads.filter((l) => l.callStatus === "spam").length}</div><div class="stat-label">Spam</div></div>
  </div>
  ${leads.length === 0 ? '<div class="empty">No leads yet. Leads will appear here after calls are handled by Claire.</div>' : `
  <table>
    <thead>
      <tr>
        <th>Name</th>
        <th>Phone</th>
        <th>City</th>
        <th>Service</th>
        <th>Timeline</th>
        <th>Contact</th>
        <th>Status</th>
        <th>Date</th>
        <th></th>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>`}
</body>
</html>`;

    res.type("html").send(html);
  } catch (err) {
    console.error("[Receptionist] Admin page error:", err);
    res.status(500).send("Error loading leads");
  }
});

export default router;
