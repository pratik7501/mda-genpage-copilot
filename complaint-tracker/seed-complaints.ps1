# Seeds 15 dummy cr_complaint records into Dataverse.
# Run from any directory:  .\seed-complaints.ps1

param(
    [string]$EnvUrl  = 'https://dev-ppuma-5344-2025.crm5.dynamics.com',
    [string]$Proxy   = 'http://rb-proxy-in.bosch.com:8080'
)

$ApiBase = "$EnvUrl/api/data/v9.2"
$token   = (az account get-access-token --resource $EnvUrl --query accessToken -o tsv)
if (-not $token) { Write-Error 'No token. Run: az login'; exit 1 }
Write-Host "Token OK"

function DvPost([string]$Path, [string]$JsonBody) {
    $h = @{
        'Authorization'    = "Bearer $token"
        'OData-MaxVersion' = '4.0'
        'OData-Version'    = '4.0'
        'Accept'           = 'application/json'
        'Content-Type'     = 'application/json; charset=utf-8'
        'Prefer'           = 'return=representation'
    }
    $p = @{ Uri = "$ApiBase/$Path"; Method = 'POST'; Headers = $h; Body = $JsonBody; UseBasicParsing = $true }
    if ($Proxy) { $p['Proxy'] = $Proxy; $p['ProxyUseDefaultCredentials'] = $true }
    $r = Invoke-WebRequest @p
    return ($r.Content | ConvertFrom-Json)
}

# Option set values
$P_LOW  = 100000001; $P_MED  = 100000002; $P_HIGH = 100000003; $P_CRIT = 100000004
$S_NEW  = 100000001; $S_IP   = 100000002; $S_PEND = 100000003
$S_ESC  = 100000004; $S_RES  = 100000005; $S_CLOS = 100000006
$C_BILL = 100000001; $C_TECH = 100000002; $C_PROD = 100000003
$C_DELV = 100000004; $C_SERV = 100000005; $C_OTH  = 100000006

$now = Get-Date
function Iso([int]$daysFromNow) { return $now.AddDays($daysFromNow).ToString('o') }

$complaints = @(
    @{ cr_title='Invoice overcharged by $200';           cr_customername='Alice Johnson';   cr_customeremail='alice.johnson@contoso.com';   cr_customerphone='+1 312 555 0101'; cr_category=$C_BILL; cr_prioritycode=$P_HIGH; cr_statuscode=$S_NEW;  cr_sladuedate=(Iso 2);  cr_issuedescription='Customer was billed $200 more than the quoted price on invoice #INV-2026-0451. Requesting immediate credit.' }
    @{ cr_title='App crashes on mobile login';           cr_customername='Bob Martinez';    cr_customeremail='bob.m@fabrikam.com';           cr_customerphone='+1 415 555 0202'; cr_category=$C_TECH; cr_prioritycode=$P_CRIT; cr_statuscode=$S_ESC; cr_sladuedate=(Iso -1); cr_issuedescription='Mobile app version 4.2.1 on iOS 18 crashes immediately after entering credentials. Issue persists after reinstall.' }
    @{ cr_title='Parcel delivered to wrong address';     cr_customername='Carol White';     cr_customeremail='carol.white@northwind.com';   cr_customerphone='+1 206 555 0303'; cr_category=$C_DELV; cr_prioritycode=$P_HIGH; cr_statuscode=$S_IP;  cr_sladuedate=(Iso 1);  cr_issuedescription='Order #ORD-78452 was delivered to 14 Oak Street instead of 41 Oak Street. Customer has not received parcel.' }
    @{ cr_title='Rude behavior from support agent';      cr_customername='David Kim';       cr_customeremail='david.kim@adventureworks.com'; cr_customerphone='+1 312 555 0404'; cr_category=$C_SERV; cr_prioritycode=$P_MED;  cr_statuscode=$S_PEND; cr_sladuedate=(Iso 3);  cr_issuedescription='During call on June 8, agent ID #A204 was dismissive and raised their voice. Customer is requesting a formal apology.' }
    @{ cr_title='Product arrived with cracked casing';   cr_customername='Emma Davis';      cr_customeremail='emma.davis@tailspin.com';     cr_customerphone='+1 650 555 0505'; cr_category=$C_PROD; cr_prioritycode=$P_MED;  cr_statuscode=$S_NEW;  cr_sladuedate=(Iso 5);  cr_issuedescription='Laptop model X300 arrived with a cracked bottom casing and a loose hinge. Photos attached in the original email.' }
    @{ cr_title='Double charge on credit card';          cr_customername='Frank Wilson';    cr_customeremail='frank.w@woodgrove.com';        cr_customerphone='+1 503 555 0606'; cr_category=$C_BILL; cr_prioritycode=$P_CRIT; cr_statuscode=$S_ESC; cr_sladuedate=(Iso -2); cr_issuedescription='Transaction on June 5 appears twice on credit card statement. Total duplicate charge: $349.99. Requesting immediate refund.' }
    @{ cr_title='Subscription not cancelled as requested';cr_customername='Grace Lee';      cr_customeremail='grace.lee@contoso.com';        cr_customerphone='+1 212 555 0707'; cr_category=$C_BILL; cr_prioritycode=$P_LOW;  cr_statuscode=$S_RES;  cr_sladuedate=(Iso 0);  cr_issuedescription='Customer requested cancellation on May 30 but was billed again on June 1. Subscription has now been cancelled and refund issued.' }
    @{ cr_title='API integration returns 500 errors';    cr_customername='Henry Brown';     cr_customeremail='henry.brown@fabrikam.com';     cr_customerphone='+1 415 555 0808'; cr_category=$C_TECH; cr_prioritycode=$P_HIGH; cr_statuscode=$S_IP;  cr_sladuedate=(Iso 1);  cr_issuedescription='REST API endpoint /api/v2/orders consistently returns HTTP 500 since the June 7 deployment. Affects all enterprise customers.' }
    @{ cr_title='Missing accessories in the box';        cr_customername='Iris Chen';       cr_customeremail='iris.chen@northwind.com';      cr_customerphone='+1 206 555 0909'; cr_category=$C_PROD; cr_prioritycode=$P_LOW;  cr_statuscode=$S_CLOS; cr_sladuedate=(Iso -5); cr_issuedescription='Power adapter and USB cable were missing from the product box. Replacement parts sent via express shipping. Resolved.' }
    @{ cr_title='Long wait times on phone support';      cr_customername='James Taylor';    cr_customeremail='james.t@adventureworks.com';   cr_customerphone='+1 312 555 1010'; cr_category=$C_SERV; cr_prioritycode=$P_LOW;  cr_statuscode=$S_NEW;  cr_sladuedate=(Iso 7);  cr_issuedescription='Customer waited over 45 minutes on hold twice this week. Requests callback option or reduced wait times.' }
    @{ cr_title='Password reset email never arrives';    cr_customername='Karen Moore';     cr_customeremail='karen.moore@tailspin.com';     cr_customerphone='+1 650 555 1111'; cr_category=$C_TECH; cr_prioritycode=$P_MED;  cr_statuscode=$S_PEND; cr_sladuedate=(Iso 2);  cr_issuedescription='Password reset emails are not being received. Checked spam. Multiple accounts affected. Issue appears to be in email delivery pipeline.' }
    @{ cr_title='Incorrect tax applied on order';        cr_customername='Liam Garcia';     cr_customeremail='liam.garcia@woodgrove.com';    cr_customerphone='+1 503 555 1212'; cr_category=$C_BILL; cr_prioritycode=$P_MED;  cr_statuscode=$S_IP;  cr_sladuedate=(Iso 3);  cr_issuedescription='Order #ORD-90123 applied a 20% tax rate instead of the correct 10% for the customer region (Oregon). Difference: $45.60.' }
    @{ cr_title='Dashboard data not updating in real-time';cr_customername='Mia Robinson'; cr_customeremail='mia.r@contoso.com';             cr_customerphone='+1 212 555 1313'; cr_category=$C_TECH; cr_prioritycode=$P_HIGH; cr_statuscode=$S_ESC; cr_sladuedate=(Iso -1); cr_issuedescription='Analytics dashboard stopped refreshing automatically after the June 8 update. Data is 6 hours stale. Business-critical for the customer.' }
    @{ cr_title='Shipment delayed by 3 weeks';           cr_customername='Noah Martinez';   cr_customeremail='noah.m@fabrikam.com';           cr_customerphone='+1 415 555 1414'; cr_category=$C_DELV; cr_prioritycode=$P_HIGH; cr_statuscode=$S_NEW;  cr_sladuedate=(Iso 1);  cr_issuedescription='Order #ORD-66789 shipped May 19, estimated delivery was May 26. Still not delivered as of June 10. No tracking updates since June 3.' }
    @{ cr_title='Refund processed to wrong account';     cr_customername='Olivia Anderson'; cr_customeremail='olivia.a@northwind.com';        cr_customerphone='+1 206 555 1515'; cr_category=$C_BILL; cr_prioritycode=$P_CRIT; cr_statuscode=$S_ESC; cr_sladuedate=(Iso -3); cr_issuedescription='Refund of $1,249.00 for order #ORD-55100 was credited to the wrong bank account. Urgent reversal and reprocessing required.' }
)

Write-Host "`nSeeding $($complaints.Count) complaint records...`n"
$ok = 0; $fail = 0

foreach ($c in $complaints) {
    $body = $c | ConvertTo-Json -Depth 5 -Compress
    try {
        $r = DvPost 'cr_complaints' $body
        Write-Host "  [OK] $($c.cr_title.Substring(0, [Math]::Min(50, $c.cr_title.Length)))"
        $ok++
    } catch {
        $msg = $_.ToString()
        # Extract inner error message if possible
        try { $msg = ($_.ErrorDetails.Message | ConvertFrom-Json).error.message } catch {}
        Write-Warning "  [FAIL] $($c.cr_title): $msg"
        $fail++
    }
}

Write-Host "`n=== Done: $ok created, $fail failed ==="
