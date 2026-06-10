#!/usr/bin/env node
// Creates the cr_Complaint Dataverse entity and all its columns in one shot.
// Run from the complaint-tracker directory:
//   node create-cr-complaint-entity.js
//
// Requires: az CLI logged in, PAC CLI auth active on dev-ppuma-5344-2025

const { execFileSync } = require('child_process');
const path = require('path');

const SCRIPTS = 'C:\\CodeApps\\power-platform-skills\\plugins\\model-apps\\scripts';
const ENV_URL = 'https://dev-ppuma-5344-2025.crm5.dynamics.com';
const SOLUTION = 'VibeCodeTest';

function run(script, ...args) {
  const scriptPath = path.join(SCRIPTS, script);
  const cmd = ['node', scriptPath, ENV_URL, ...args];
  console.log('\n▶ ' + cmd.join(' '));
  try {
    const out = execFileSync('node', [scriptPath, ENV_URL, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    const result = JSON.parse(out.trim());
    if (!result.ok) throw new Error(result.error || JSON.stringify(result));
    console.log('  ✓', JSON.stringify(result));
    return result;
  } catch (err) {
    console.error('  ✗', err.message || err.stderr || err);
    process.exit(1);
  }
}

async function main() {
  console.log('=== Creating cr_Complaint entity in', ENV_URL, '===\n');

  // ── 1. Create table ─────────────────────────────────────────────────────────
  const table = run('create-table.js',
    'cr_Complaint', 'Customer Complaint', 'Customer Complaints',
    '--primary-name', 'Title',
    '--primary-name-logical', 'cr_title',
    '--primary-name-max-length', '200',
    '--ownership', 'user',
    '--solution', SOLUTION
  );
  const entityId = table.metadataId;
  console.log('\n  Entity metadataId:', entityId);

  // ── 2. Text columns ──────────────────────────────────────────────────────────
  run('add-column.js', 'cr_complaint', 'cr_CustomerName', 'Customer Name', 'string',
    '--max-length', '200', '--solution', SOLUTION);

  run('add-column.js', 'cr_complaint', 'cr_CustomerEmail', 'Customer Email', 'string',
    '--max-length', '300', '--format', 'Email', '--solution', SOLUTION);

  run('add-column.js', 'cr_complaint', 'cr_CustomerPhone', 'Customer Phone', 'string',
    '--max-length', '50', '--format', 'Phone', '--solution', SOLUTION);

  run('add-column.js', 'cr_complaint', 'cr_IssueDescription', 'Issue Description', 'memo',
    '--max-length', '4000', '--solution', SOLUTION);

  run('add-column.js', 'cr_complaint', 'cr_EscalationReason', 'Escalation Reason', 'memo',
    '--max-length', '2000', '--solution', SOLUTION);

  run('add-column.js', 'cr_complaint', 'cr_ResolutionNotes', 'Resolution Notes', 'memo',
    '--max-length', '2000', '--solution', SOLUTION);

  // ── 3. Priority picklist (100000001–100000004) ───────────────────────────────
  run('add-column.js', 'cr_complaint', 'cr_PriorityCode', 'Priority', 'picklist',
    '--options', JSON.stringify([
      { value: 100000001, label: 'Low' },
      { value: 100000002, label: 'Medium' },
      { value: 100000003, label: 'High' },
      { value: 100000004, label: 'Critical' },
    ]),
    '--solution', SOLUTION
  );

  // ── 4. Status picklist (100000001–100000006) ─────────────────────────────────
  run('add-column.js', 'cr_complaint', 'cr_StatusCode', 'Complaint Status', 'picklist',
    '--options', JSON.stringify([
      { value: 100000001, label: 'New' },
      { value: 100000002, label: 'In Progress' },
      { value: 100000003, label: 'Pending Customer' },
      { value: 100000004, label: 'Escalated' },
      { value: 100000005, label: 'Resolved' },
      { value: 100000006, label: 'Closed' },
    ]),
    '--solution', SOLUTION
  );

  // ── 5. Category picklist (100000001–100000006) ───────────────────────────────
  run('add-column.js', 'cr_complaint', 'cr_Category', 'Category', 'picklist',
    '--options', JSON.stringify([
      { value: 100000001, label: 'Billing' },
      { value: 100000002, label: 'Technical Support' },
      { value: 100000003, label: 'Product Quality' },
      { value: 100000004, label: 'Delivery' },
      { value: 100000005, label: 'Customer Service' },
      { value: 100000006, label: 'Other' },
    ]),
    '--solution', SOLUTION
  );

  // ── 6. DateTime columns ──────────────────────────────────────────────────────
  run('add-column.js', 'cr_complaint', 'cr_SlaDueDate', 'SLA Due Date', 'datetime',
    '--format', 'DateAndTime', '--behavior', 'UserLocal', '--solution', SOLUTION);

  // ── 7. Boolean column ────────────────────────────────────────────────────────
  run('add-column.js', 'cr_complaint', 'cr_SlaBreached', 'SLA Breached', 'boolean',
    '--true-label', 'Yes', '--false-label', 'No', '--default', 'false', '--solution', SOLUTION);

  console.log('\n=== ✅ cr_Complaint entity created successfully ===');
  console.log('Next: pac model genpage generate-types --data-sources "cr_complaint"');
}

main().catch(err => { console.error(err); process.exit(1); });
