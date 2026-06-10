# Creates the cr_Complaint Dataverse entity and all columns via Web API.
# Run from any directory:  .\create-cr-complaint-entity.ps1
#
# Option set values use 100000001+ as required by Dataverse for custom picklists.
# The TSX files are already coded to match these values.

param(
    [string]$EnvUrl   = 'https://dev-ppuma-5344-2025.crm5.dynamics.com',
    [string]$Solution = 'VibeCodeTest',
    [string]$Proxy    = 'http://rb-proxy-in.bosch.com:8080'
)

Set-StrictMode -Off
$ErrorActionPreference = 'Continue'
$ApiBase = "$EnvUrl/api/data/v9.2"

# ── Auth ──────────────────────────────────────────────────────────────────────
$token = (az account get-access-token --resource $EnvUrl --query accessToken -o tsv)
if (-not $token) { Write-Error 'No access token. Run: az login'; exit 1 }
Write-Host 'Token OK'

# ── Core HTTP helper ──────────────────────────────────────────────────────────
function DvPost {
    param([string]$Path, [string]$JsonBody)
    $uri = "$ApiBase/$Path"
    $h = @{
        'Authorization'    = "Bearer $token"
        'OData-MaxVersion' = '4.0'
        'OData-Version'    = '4.0'
        'Accept'           = 'application/json'
        'Content-Type'     = 'application/json; charset=utf-8'
    }
    $p = @{ Uri = $uri; Method = 'POST'; Headers = $h; Body = $JsonBody; UseBasicParsing = $true }
    if ($Proxy) { $p['Proxy'] = $Proxy; $p['ProxyUseDefaultCredentials'] = $true }
    $r = Invoke-WebRequest @p
    return ($r.Content | ConvertFrom-Json)
}

function DvGet {
    param([string]$Path)
    $uri = "$ApiBase/$Path"
    $h = @{
        'Authorization'    = "Bearer $token"
        'OData-MaxVersion' = '4.0'
        'OData-Version'    = '4.0'
        'Accept'           = 'application/json'
    }
    $p = @{ Uri = $uri; Method = 'GET'; Headers = $h; UseBasicParsing = $true }
    if ($Proxy) { $p['Proxy'] = $Proxy; $p['ProxyUseDefaultCredentials'] = $true }
    $r = Invoke-WebRequest @p
    return ($r.Content | ConvertFrom-Json)
}

# ── JSON building helpers ─────────────────────────────────────────────────────
function jLabel([string]$t) {
    return '{"@odata.type":"Microsoft.Dynamics.CRM.Label","UserLocalizedLabel":{"@odata.type":"Microsoft.Dynamics.CRM.LocalizedLabel","Label":' + 
           (ConvertTo-Json $t) + ',"LanguageCode":1033},"LocalizedLabels":[{"@odata.type":"Microsoft.Dynamics.CRM.LocalizedLabel","Label":' +
           (ConvertTo-Json $t) + ',"LanguageCode":1033}]}'
}

function jRL([string]$v = 'None') {
    return '{"@odata.type":"Microsoft.Dynamics.CRM.AttributeRequiredLevelManagedProperty","Value":"' + $v + '","CanBeChanged":true,"ManagedPropertyLogicalName":"canmodifyrequirementlevelsettings"}'
}

# ── Add to solution helper ────────────────────────────────────────────────────
function AddToSolution([string]$id, [int]$type) {
    $json = '{"ComponentId":"' + $id + '","ComponentType":' + $type + ',"SolutionUniqueName":"' + $Solution + '","AddRequiredComponents":false}'
    try { DvPost 'AddSolutionComponent' $json | Out-Null; Write-Host '  -> added to solution' }
    catch { Write-Warning "  add-to-solution: $_" }
}

# ── 1. Create entity ──────────────────────────────────────────────────────────
Write-Host ''
Write-Host '1. Creating entity cr_Complaint...'

$primaryAttr = '{"@odata.type":"Microsoft.Dynamics.CRM.StringAttributeMetadata","AttributeType":"String","AttributeTypeName":{"Value":"StringType"},"SchemaName":"cr_Title","DisplayName":' + (jLabel 'Title') + ',"Description":' + (jLabel 'Complaint Title') + ',"RequiredLevel":' + (jRL 'ApplicationRequired') + ',"MaxLength":200,"FormatName":{"Value":"Text"},"IsPrimaryName":true}'

$entityJson = '{"@odata.type":"Microsoft.Dynamics.CRM.EntityMetadata","SchemaName":"cr_Complaint","DisplayName":' + (jLabel 'Customer Complaint') + ',"DisplayCollectionName":' + (jLabel 'Customer Complaints') + ',"Description":' + (jLabel 'Customer complaint tracking') + ',"OwnershipType":"UserOwned","HasActivities":false,"HasNotes":false,"IsActivity":false,"Attributes":[' + $primaryAttr + ']}'

try {
    $resp = DvPost 'EntityDefinitions' $entityJson
    $entityId = $resp.MetadataId
    Write-Host "  Created. MetadataId: $entityId"
    AddToSolution $entityId 1
} catch {
    if ($_ -match 'already' -or $_ -match 'duplicate' -or $_ -match '0x80041d27') {
        Write-Host '  Entity already exists - fetching MetadataId...'
        $ex = DvGet "EntityDefinitions(LogicalName='cr_complaint')"
        $entityId = $ex.MetadataId
        Write-Host "  MetadataId: $entityId"
    } else {
        Write-Error "Entity creation failed: $_"
        exit 1
    }
}

$attrsPath = "EntityDefinitions(LogicalName='cr_complaint')/Attributes"

# ── 2. String columns ─────────────────────────────────────────────────────────
Write-Host ''
Write-Host '2. Adding string columns...'

$cols = @(
    @{ S='cr_CustomerName';  D='Customer Name';  L=200; F='Text'  }
    @{ S='cr_CustomerEmail'; D='Customer Email'; L=300; F='Email' }
    @{ S='cr_CustomerPhone'; D='Customer Phone'; L=50;  F='Phone' }
)

foreach ($c in $cols) {
    Write-Host "  + $($c.S)..."
    $j = '{"@odata.type":"Microsoft.Dynamics.CRM.StringAttributeMetadata","AttributeType":"String","AttributeTypeName":{"Value":"StringType"},"SchemaName":"' + $c.S + '","DisplayName":' + (jLabel $c.D) + ',"Description":' + (jLabel $c.D) + ',"RequiredLevel":' + (jRL) + ',"MaxLength":' + $c.L + ',"FormatName":{"Value":"' + $c.F + '"}}'
    try { $r = DvPost $attrsPath $j; Write-Host "    OK ($($r.MetadataId))"; AddToSolution $r.MetadataId 2 }
    catch { Write-Warning "    FAIL: $_" }
}

# ── 3. Memo columns ───────────────────────────────────────────────────────────
Write-Host ''
Write-Host '3. Adding memo columns...'

$memos = @(
    @{ S='cr_IssueDescription'; D='Issue Description'; L=4000 }
    @{ S='cr_EscalationReason'; D='Escalation Reason'; L=2000 }
    @{ S='cr_ResolutionNotes';  D='Resolution Notes';  L=2000 }
)

foreach ($m in $memos) {
    Write-Host "  + $($m.S)..."
    $j = '{"@odata.type":"Microsoft.Dynamics.CRM.MemoAttributeMetadata","AttributeType":"Memo","AttributeTypeName":{"Value":"MemoType"},"SchemaName":"' + $m.S + '","DisplayName":' + (jLabel $m.D) + ',"Description":' + (jLabel $m.D) + ',"RequiredLevel":' + (jRL) + ',"MaxLength":' + $m.L + ',"FormatName":{"Value":"TextArea"}}'
    try { $r = DvPost $attrsPath $j; Write-Host "    OK ($($r.MetadataId))"; AddToSolution $r.MetadataId 2 }
    catch { Write-Warning "    FAIL: $_" }
}

# ── 4. Picklist columns ───────────────────────────────────────────────────────
Write-Host ''
Write-Host '4. Adding picklist columns...'

function MakePicklistJson([string]$Schema, [string]$Display, [array]$Opts) {
    $optJson = ($Opts | ForEach-Object {
        '{"@odata.type":"Microsoft.Dynamics.CRM.OptionMetadata","Value":' + $_.V + ',"Label":' + (jLabel $_.L) + ',"Description":' + (jLabel $_.L) + '}'
    }) -join ','
    return '{"@odata.type":"Microsoft.Dynamics.CRM.PicklistAttributeMetadata","AttributeType":"Picklist","AttributeTypeName":{"Value":"PicklistType"},"SchemaName":"' + $Schema + '","DisplayName":' + (jLabel $Display) + ',"Description":' + (jLabel $Display) + ',"RequiredLevel":' + (jRL) + ',"OptionSet":{"@odata.type":"Microsoft.Dynamics.CRM.OptionSetMetadata","IsGlobal":false,"OptionSetType":"Picklist","Options":[' + $optJson + ']}}'
}

# Priority
Write-Host '  + cr_PriorityCode...'
$j = MakePicklistJson 'cr_PriorityCode' 'Priority' @(
    @{ V=100000001; L='Low'      }
    @{ V=100000002; L='Medium'   }
    @{ V=100000003; L='High'     }
    @{ V=100000004; L='Critical' }
)
try { $r = DvPost $attrsPath $j; Write-Host "    OK ($($r.MetadataId))"; AddToSolution $r.MetadataId 2 }
catch { Write-Warning "    FAIL: $_" }

# Status
Write-Host '  + cr_StatusCode...'
$j = MakePicklistJson 'cr_StatusCode' 'Complaint Status' @(
    @{ V=100000001; L='New'              }
    @{ V=100000002; L='In Progress'      }
    @{ V=100000003; L='Pending Customer' }
    @{ V=100000004; L='Escalated'        }
    @{ V=100000005; L='Resolved'         }
    @{ V=100000006; L='Closed'           }
)
try { $r = DvPost $attrsPath $j; Write-Host "    OK ($($r.MetadataId))"; AddToSolution $r.MetadataId 2 }
catch { Write-Warning "    FAIL: $_" }

# Category
Write-Host '  + cr_Category...'
$j = MakePicklistJson 'cr_Category' 'Category' @(
    @{ V=100000001; L='Billing'           }
    @{ V=100000002; L='Technical Support' }
    @{ V=100000003; L='Product Quality'   }
    @{ V=100000004; L='Delivery'          }
    @{ V=100000005; L='Customer Service'  }
    @{ V=100000006; L='Other'             }
)
try { $r = DvPost $attrsPath $j; Write-Host "    OK ($($r.MetadataId))"; AddToSolution $r.MetadataId 2 }
catch { Write-Warning "    FAIL: $_" }

# ── 5. DateTime column ────────────────────────────────────────────────────────
Write-Host ''
Write-Host '5. Adding datetime column...'
Write-Host '  + cr_SlaDueDate...'
$j = '{"@odata.type":"Microsoft.Dynamics.CRM.DateTimeAttributeMetadata","AttributeType":"DateTime","AttributeTypeName":{"Value":"DateTimeType"},"SchemaName":"cr_SlaDueDate","DisplayName":' + (jLabel 'SLA Due Date') + ',"Description":' + (jLabel 'SLA target resolution deadline') + ',"RequiredLevel":' + (jRL) + ',"Format":"DateAndTime","DateTimeBehavior":{"Value":"UserLocal"}}'
try { $r = DvPost $attrsPath $j; Write-Host "    OK ($($r.MetadataId))"; AddToSolution $r.MetadataId 2 }
catch { Write-Warning "    FAIL: $_" }

# ── 6. Boolean column ─────────────────────────────────────────────────────────
Write-Host ''
Write-Host '6. Adding boolean column...'
Write-Host '  + cr_SlaBreached...'
$j = '{"@odata.type":"Microsoft.Dynamics.CRM.BooleanAttributeMetadata","AttributeType":"Boolean","AttributeTypeName":{"Value":"BooleanType"},"SchemaName":"cr_SlaBreached","DisplayName":' + (jLabel 'SLA Breached') + ',"Description":' + (jLabel 'True when SLA deadline has passed without resolution') + ',"RequiredLevel":' + (jRL) + ',"DefaultValue":false,"OptionSet":{"@odata.type":"Microsoft.Dynamics.CRM.BooleanOptionSetMetadata","TrueOption":{"@odata.type":"Microsoft.Dynamics.CRM.OptionMetadata","Value":1,"Label":' + (jLabel 'Yes') + '},"FalseOption":{"@odata.type":"Microsoft.Dynamics.CRM.OptionMetadata","Value":0,"Label":' + (jLabel 'No') + '}}}'
try { $r = DvPost $attrsPath $j; Write-Host "    OK ($($r.MetadataId))"; AddToSolution $r.MetadataId 2 }
catch { Write-Warning "    FAIL: $_" }

# ── 7. Publish ────────────────────────────────────────────────────────────────
Write-Host ''
Write-Host '7. Publishing customizations...'
$j = '{"ParameterXml":"<importexportxml><entities><entity>cr_complaint</entity></entities></importexportxml>"}'
try { DvPost 'PublishXml' $j | Out-Null; Write-Host '   Published OK' }
catch { Write-Warning "   PublishXml: $_" }

Write-Host ''
Write-Host '=== cr_complaint entity created. Next: redeploy the pages ==='
Write-Host 'Run: cd C:\CodeApps\MDA; .\complaint-tracker\redeploy-pages.ps1'
