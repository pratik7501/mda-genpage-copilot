# Genpage Plan — Customer Complaint Tracker
**Generated:** June 2026  
**Solution:** VibeCodeTest  
**App:** CRM Model App (62619b34-fd62-f111-a826-7ced8db58c46)

---

## Overview
Two-page complaint tracking system deployed as Power Apps generative pages.

| Page | Slug | Purpose |
|---|---|---|
| Complaint Tracker | `complaint-tracker` | List, filter, sort complaints; side-panel detail view |
| Complaint Dashboard | `complaint-dashboard` | KPI cards, status/priority charts, agent workload |

---

## Data Model — `cr_complaint` (Custom Entity)

**Entity logical name:** `cr_complaint`  
**Entity set name:** `cr_complaints`  
**Display name:** Customer Complaint  
**Plural display name:** Customer Complaints

### Fields

| Logical Name | Type | Description |
|---|---|---|
| `cr_complaintid` | GUID (PK) | Primary key |
| `cr_title` | Single Line Text | Short complaint subject |
| `cr_customername` | Single Line Text | Customer full name |
| `cr_customeremail` | Email | Customer email address |
| `cr_customerphone` | Phone | Customer phone number |
| `cr_issuedescription` | Multiline Text | Detailed issue description |
| `cr_prioritycode` | Option Set | Low(1) / Medium(2) / High(3) / Critical(4) |
| `cr_statuscode` | Option Set | New(1) / In Progress(2) / Pending Customer(3) / Escalated(4) / Resolved(5) / Closed(6) |
| `cr_category` | Option Set | Billing(1) / Technical(2) / Product Quality(3) / Delivery(4) / Customer Service(5) / Other(6) |
| `cr_sladuedate` | Date & Time | SLA target resolution datetime |
| `cr_slabreached` | Two Options (bool) | Set true when SLA deadline passed without resolution |
| `cr_escalationreason` | Multiline Text | Reason provided on escalation |
| `cr_resolutionnotes` | Multiline Text | Notes added when resolving |
| `_cr_assignedagentid_value` | Lookup → systemuser | Agent assigned to handle |
| `createdon` | Date & Time | Auto-generated creation timestamp |
| `modifiedon` | Date & Time | Auto-generated last modified timestamp |
| `_ownerid_value` | Lookup → systemuser/team | Record owner |

---

## Page 1 — `complaint-tracker`

### Features
- **Header:** Title, open-complaint count badge, real-time search input
- **Filter bar:** Tab-style buttons — All / New / In Progress / Escalated / Resolved / Closed
- **Data grid (sortable, resizable columns):**
  - Title, Customer Name, Category, Priority (colored badge), Status (colored badge),
    SLA Due Date (red when breached), Assigned Agent, Created On
- **SLA breach indicator:** Computed from `cr_sladuedate < now` when status ≠ Resolved/Closed
- **Side panel** (opens on row click):
  - Customer: name, email, phone
  - Issue: title, category, description
  - Tracking: priority, status, SLA due, breached flag
  - Assignment: agent, owner, created, modified
  - **Action:** "Open Record" → `Xrm.Navigation.openForm` to native Dataverse form

### Rules compliance
- Rule 14: All data fetched in one `dataApi.queryTable()` call, no dependent fetches
- Rule 16/17: `position: relative` on root div, `contain: layout`
- All styles via `makeStyles` / `tokens` — no hardcoded colour values
- `export default GeneratedComponent` at bottom of file

---

## Page 2 — `complaint-dashboard`

### Features
- **KPI Cards row:** Total Complaints, Open (active), Critical Priority, SLA Breached, Resolved This Month
- **Status distribution:** Horizontal bar chart per status (CSS width from percentage)
- **Priority distribution:** Horizontal bar chart per priority
- **Recent escalations:** Last 5 escalated records — title, customer, SLA due
- **Agent workload:** Top 5 agents ranked by open complaint count with mini bar

### Rules compliance
- Same single-fetch, makeStyles, export default pattern as page 1
- No external chart libraries — bars are pure CSS with Fluent tokens

---

## Entity Creation Script

Before deploying pages, create the entity via PAC CLI:

```powershell
# Create solution-aware custom entity
pac solution add-reference --path "C:\CodeApps\MDA"

# Or create via Dataverse Web API
# POST {orgUrl}/api/data/v9.2/EntityDefinitions
# Body: see cr_complaint entity definition JSON
```

Or create via Power Apps Studio:
1. Open make.powerapps.com → Solutions → VibeCodeTest
2. New → Table → Name: "Customer Complaint", Plural: "Customer Complaints"
3. Add all fields listed above with correct types and option-set values

---

## Deploy Commands

```powershell
# Upload / create new pages
pac model genpage upload `
  --name "Complaint Tracker" `
  --code-file complaint-tracker\complaint-tracker.tsx `
  --app-id 62619b34-fd62-f111-a826-7ced8db58c46 `
  --data-sources "cr_complaint" `
  --prompt "<user prompt>" `
  --agent-message "<agent summary>" `
  --add-to-sitemap

# Update existing pages by page ID
pac model genpage upload `
  --page-id cef84ddb-5b54-4624-8779-c56368edbab4 `
  --code-file complaint-tracker\complaint-tracker.tsx `
  --app-id 62619b34-fd62-f111-a826-7ced8db58c46 `
  --data-sources "cr_complaint" `
  --prompt "<user prompt>" `
  --agent-message "<agent summary>"
```

## Deployed Page IDs

| Page | Page ID |
|---|---|
| Complaint Tracker | `cef84ddb-5b54-4624-8779-c56368edbab4` |
| Complaint Dashboard | `5f104672-2097-45ac-85b6-08768bed8bd8` |
