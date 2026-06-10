# Power Apps Generative Pages — Copilot Agent Workflow

Build and deploy **generative pages (genux)** for Power Apps model-driven apps using GitHub Copilot agent mode.

This repo contains:
- The Copilot agent prompt (`.github/prompts/genpage.prompt.md`) that drives the full workflow
- Example generated pages (`complaint-tracker/`)

---

## What you can build

Tell Copilot in one sentence what app you want. It will:
1. Create any required Dataverse entities
2. Generate TypeScript + Fluent UI V9 page code
3. Deploy to your model-driven app via PAC CLI

**Example:** *"Create a customer complaint tracking app. It should capture customer details, issue description, priority, status, and SLA. Include escalation if SLA breaches and assign to support agents. Add a dashboard view for open vs resolved complaints."*

---

## Prerequisites

| Requirement | Check |
|---|---|
| Node.js (any LTS) | `node --version` |
| PAC CLI ≥ 2.8.1 | `pac help 2>&1 \| Select-String Version` |
| Azure CLI | `az account show` |
| VS Code with GitHub Copilot | — |
| Power Platform environment with Dataverse | — |

**Install PAC CLI** (if missing):
```powershell
dotnet tool install -g Microsoft.PowerApps.CLI.Tool
```

---

## Setup (one-time, ~5 min)

### Step 1 — Clone the Microsoft plugin repo

```powershell
git clone https://github.com/microsoft/power-platform-skills.git C:\CodeApps\power-platform-skills
```

> You can clone anywhere. Just remember the path for Step 3.

### Step 2 — Clone this repo

```powershell
git clone https://github.com/pratik7501/mda-genpage-copilot.git C:\CodeApps\MDA
code C:\CodeApps\MDA
```

### Step 3 — Point the prompt at your clone

Open `.github/prompts/genpage.prompt.md` and update the four path lines near the top:

```
**PLUGIN_ROOT:** C:\CodeApps\power-platform-skills\plugins\model-apps
**Plugin source:** C:\CodeApps\power-platform-skills\plugins\model-apps
**References:** C:\CodeApps\power-platform-skills\plugins\model-apps\references\
**Samples:** C:\CodeApps\power-platform-skills\plugins\model-apps\samples\
**Scripts:** C:\CodeApps\power-platform-skills\plugins\model-apps\scripts\
```

Replace `C:\CodeApps\power-platform-skills` with wherever you cloned in Step 1.
On Mac/Linux use forward slashes: `~/CodeApps/power-platform-skills/plugins/model-apps`.

### Step 4 — Authenticate

```powershell
# Azure CLI
az login

# PAC CLI — create a profile for your Power Platform environment
pac auth create --environment <your-environment-url>
pac auth list    # verify the correct profile is marked as (Active)
```

---

## Using the Copilot agent

1. Open VS Code in the cloned workspace.
2. Open Copilot Chat (`Ctrl+Alt+I`).
3. Switch to **agent mode** (click the mode selector, choose "Agent").
4. Select the **genpage** prompt tool (click the paperclip/tools icon → Prompts → `genpage`).
5. Type your app description and press Enter.

Copilot will ask clarifying questions (new vs edit, app name, solution, entities), present a plan for your approval, then generate and deploy the page.

---

## Example — Complaint Tracker

The `complaint-tracker/` folder contains a fully working example:

| File | Description |
|---|---|
| `complaint-tracker.tsx` | Main list + detail + new complaint form |
| `complaint-dashboard.tsx` | KPI cards, bar charts, agent workload |
| `genpage-plan.md` | The plan Copilot generated before coding |
| `RuntimeTypes.ts` | PAC CLI-generated entity types |
| `create-cr-complaint-entity.ps1` | PowerShell script that created the Dataverse entity |
| `seed-complaints.ps1` | Seeds 15 dummy complaint records |

---

## Corporate proxy users

If you're behind a corporate proxy, PowerShell HTTP calls (Dataverse Web API) need extra flags.
Find your proxy address via:

```powershell
[System.Net.WebRequest]::GetSystemWebProxy().GetProxy("https://yourenv.crm.dynamics.com")
```

Then add to every `Invoke-WebRequest` call:
```powershell
-Proxy "http://your-proxy:port" -ProxyUseDefaultCredentials
```

PAC CLI and `az` use the system proxy automatically — no extra config needed.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `pac model genpage upload` fails with missing args | Both `--prompt` and `--agent-message` are required |
| PAC CLI auth switches to wrong profile | `pac auth list` → `pac auth select --index N` |
| Dataverse entity not found | Run the entity creation script first, then regenerate RuntimeTypes |
| Picklist values 1–6 not working | Custom Dataverse picklists start at `100000001`, not `1` |
| `_ownerid_value` display name | Use `_ownerid_value@OData.Community.Display.V1.FormattedValue` |
