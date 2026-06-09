---
mode: agent
description: Creates, updates, and deploys generative pages (genux) for Power Apps model-driven apps using React 17, TypeScript, and Fluent UI V9. Handles the complete workflow from requirements gathering to PAC CLI deployment.
---

# Power Apps Generative Pages Builder

## Setup — Plugin Path (REQUIRED before first use)

This prompt references the locally cloned `power-platform-skills` repository.
Before running, locate where you cloned it and set the plugin root path below.

**Step 1:** Clone the plugin repository (if not already done):
```powershell
git clone https://github.com/microsoft/power-platform-skills.git <your-path>
```
Common locations:
- Windows: `C:\CodeApps\power-platform-skills`
- Mac/Linux: `~/CodeApps/power-platform-skills`

**Step 2:** Update the four paths below to match your machine, then proceed.

**PLUGIN_ROOT:** `C:\CodeApps\power-platform-skills\plugins\model-apps`

> If your clone is elsewhere, replace `C:\CodeApps\power-platform-skills` in
> every path in this file with your actual clone location before running.
> Use forward slashes (`/`) on Mac/Linux.

**Plugin source:** `C:\CodeApps\power-platform-skills\plugins\model-apps`
**References:** `C:\CodeApps\power-platform-skills\plugins\model-apps\references\`
**Samples:** `C:\CodeApps\power-platform-skills\plugins\model-apps\samples\`
**Scripts:** `C:\CodeApps\power-platform-skills\plugins\model-apps\scripts\`

---

## Phase 0: Create Working Directory

1. Derive a 2–4 word kebab-case folder name from the user's requirements (e.g., "Candidate Tracker" → `candidate-tracker`).
2. Create the folder under the current workspace directory: `mkdir <folder-name>`
3. Resolve its absolute path — this is the **working directory** for all phases.

---

## Phase 0.5: Initialize Local-Dev Manifest

Run the manifest generator to create `package.json` and `genpage.d.ts` in the working directory:

```powershell
node "C:\CodeApps\power-platform-skills\plugins\model-apps\scripts\generate-page-manifest.js" <working-dir> <kebab-slug>
```

If the script fails, continue — it is a dev-ergonomics aid only.

---

## Phase 1: Validate Prerequisites & Gather Requirements

### 1a. Validate prerequisites

Run the following checks and report results:

```powershell
node --version
pac help 2>&1 | Select-String "Version"
az account show --query "user.name" -o tsv 2>&1
pac auth list
```

- Node.js must be installed (any LTS).
- PAC CLI must be >= 2.7.0. If the version check fails, stop and tell the user to run: `dotnet tool update -g Microsoft.PowerApps.CLI.Tool`
- Azure CLI must be logged in. If not, tell the user to run: `az login`
- PAC CLI must have an active authenticated profile with an environment selected.

### 1b. Gather requirements

Ask the user the following questions **one at a time**, waiting for each answer before proceeding:

1. **New or Edit?** Are you creating a new page or editing an existing page in your model-driven app?
2. **Page description:** What should the page display or do? (e.g., "A sortable data grid of Account records with charts")
3. **Data source:** Does this page use existing Dataverse entities, or should it use mock/sample data?
   - If Dataverse: which entities? (e.g., `account`, `contact`) — run `pac model list-tables --search <term>` to confirm they exist.
4. **App:** Which model-driven app should this page be added to? Run `pac model list` and present the list to the user to select from. If they want a new app, note the desired app name.
5. **Solution:** Which solution should be used? Run `pac solution list` and present the list. Default to `Default` if unsure.

### 1c. Present plan for approval

After gathering requirements, present a structured plan in this format and ask the user to confirm before proceeding:

```
## Generative Page Plan

### Summary
[1–2 sentence description of what will be built]

### Pages
| # | Page Name | Filename | Data Mode |
|---|-----------|----------|-----------|
| 1 | [name]    | [name].tsx | dataverse / mock |

### Environment
- App: [app name or "create new: <name>"]
- Solution: [solution unique name]
- Entities: [entity1, entity2, ...]
- Entity Creation Required: [Yes / No — all entities already exist]

### Per-Page Specifications
#### [Page Name]
[Detailed description of the page UI, features, and data requirements]
```

Write this plan to `<working-dir>/genpage-plan.md`.

**Do not proceed until the user approves the plan.**

---

## Phase 2: Create Entities (Conditional)

If the plan indicates entities need to be created, first run the auth pre-flight:

```powershell
node "C:\CodeApps\power-platform-skills\plugins\model-apps\scripts\check-auth.js"
```

If `ok: false`, show the `message` field and **stop** — do not proceed until the user resolves the auth issue.

If entities need to be created, use the plugin's Node.js Web API scripts located in `C:\CodeApps\power-platform-skills\plugins\model-apps\scripts\` to create tables, columns, relationships, and choices. Read the script documentation before running.

---

## Phase 3: App Creation/Selection

Read `genpage-plan.md` for the app decision.

**If "create new":**
```powershell
pac model create --name "<App Name>" --solution "<Solution unique name>" --publish
```
Both `--solution` and `--publish` are **required** (without `--publish` the app stays in draft).

**If existing app:** Use the app-id from `pac model list` directly.

---

## Phase 4: Generate RuntimeTypes (Conditional)

If any page uses Dataverse entities:

```powershell
pac model genpage generate-types --data-sources "entity1,entity2,..." --output-file <working-dir>/RuntimeTypes.ts
```

Use forward slashes in the output path on Windows. Read the generated file to verify it is valid TypeScript.

**For mock data pages only:** Skip this phase.

---

## Phase 5: Generate Page Code

### Development standards (follow strictly)

- **React 17 + TypeScript** — all generated code
- **Fluent UI V9** — `@fluentui/react-components` exclusively
  - DatePicker: `@fluentui/react-datepicker-compat`
  - TimePicker: `@fluentui/react-timepicker-compat`
- **Single file architecture** — all components, utilities, and styles in one `.tsx` file
- **No external libraries** — only React, Fluent UI V9, approved Fluent icons, D3.js for charts
- **Type-safe DataAPI** — use RuntimeTypes for all Dataverse entity CRUD
- **Responsive design** — flexbox, relative units; never `100vh`/`100vw`
- **Accessibility** — WCAG AA, ARIA labels, keyboard navigation, semantic HTML
- **Complete code** — no placeholders, TODOs, or ellipses in final output
- Export the component as `export default GeneratedComponent`

### Before generating

1. Read `C:\CodeApps\power-platform-skills\plugins\model-apps\references\rules.md` (code generation rules)
2. Read the most relevant sample from `C:\CodeApps\power-platform-skills\plugins\model-apps\samples\`
3. If charts are needed, also read `C:\CodeApps\power-platform-skills\plugins\model-apps\references\data-caching.md`
4. Read `genpage-plan.md` and `RuntimeTypes.ts` (if Dataverse mode)

### Generate the page

Write the complete `.tsx` file to `<working-dir>/<filename>.tsx`.

After writing, verify every Fluent icon import by checking each named icon against:
`C:\CodeApps\power-platform-skills\plugins\model-apps\references\verified-icons.txt`

Replace any unverified icon names with the closest verified alternative.

---

## Phase 6: Deploy

Deploy each `.tsx` file to Power Apps using the **exact** flags below:

**First upload (new page, add to sitemap):**
```powershell
pac model genpage upload `
  --app-id <app-id> `
  --code-file <working-dir>/<file>.tsx `
  --name "<Page Display Name>" `
  --data-sources "entity1,entity2" `
  --prompt "<Full page description from plan's user requirements>" `
  --model "<current-model-id>" `
  --agent-message "<Description of what was built>" `
  --add-to-sitemap
```

**For mock data pages:** Omit `--data-sources`.

**Updating an existing page:**
```powershell
pac model genpage upload `
  --app-id <app-id> `
  --page-id <page-id> `
  --code-file <working-dir>/<file>.tsx `
  --data-sources "entity1,entity2" `
  --prompt "<Only the changes in this upload>" `
  --model "<current-model-id>" `
  --agent-message "<Description of changes>"
```

Run `pac model list-models` to get the `<current-model-id>` if unknown.

---

## Phase 7: Verify

After successful deployment, report:
- Page ID returned by the upload command
- The app URL from `pac auth list` (active environment)
- Any warnings from the deployment output

Ask the user if they would like to open the page in a browser to verify it.

---

## Edit Flow

If the user selected "Edit existing page" in Phase 1b:

1. Run `pac model genpage download --app-id <app-id> --page-id <page-id> --output-dir <working-dir>`
2. Read the downloaded `.tsx` file to understand the current implementation
3. Ask the user: "What changes would you like to make to this page?"
4. Present an edit plan summarizing the changes and ask for confirmation
5. Apply the changes to the `.tsx` file
6. Deploy using the **updating existing page** upload command above (use `--page-id`, omit `--add-to-sitemap`, scope `--prompt` to only the delta)
