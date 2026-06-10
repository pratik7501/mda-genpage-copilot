// ---------------- Type Definitions which can be imported from ./RuntimeTypes -------------------------
export interface TableRegistrations extends BaseTableRegistrations {
    "cr_complaint": cr_complaint,
}
export interface EnumRegistrations extends BaseEnumRegistrations {
    "cr_complaint-cr_category": cr_complaint_cr_category,
    "cr_complaint-cr_prioritycode": cr_complaint_cr_prioritycode,
    "cr_complaint-cr_slabreached": cr_complaint_cr_slabreached,
    "cr_complaint-cr_statuscode": cr_complaint_cr_statuscode,
    "cr_complaint-statecode": cr_complaint_statecode,
    "cr_complaint-statuscode": cr_complaint_statuscode,
}
export type cr_complaint = TableRow<{
    // Primary Key Column
    readonly cr_complaintid: string,
    cr_category: cr_complaint_cr_category,
    cr_customeremail: string,
    cr_customername: string,
    cr_customerphone: string,
    cr_escalationreason: string,
    cr_issuedescription: string,
    cr_prioritycode: cr_complaint_cr_prioritycode,
    cr_resolutionnotes: string,
    cr_slabreached: cr_complaint_cr_slabreached,
    cr_sladuedate: Date,
    cr_statuscode: cr_complaint_cr_statuscode,
    cr_title: string,
    readonly createdbyname: string,
    readonly createdbyyominame: string,
    readonly createdonbehalfbyname: string,
    readonly createdonbehalfbyyominame: string,
    readonly modifiedbyname: string,
    readonly modifiedbyyominame: string,
    readonly modifiedonbehalfbyname: string,
    readonly modifiedonbehalfbyyominame: string,
    readonly owningbusinessunitname: string,
    statecode: cr_complaint_statecode,
    statuscode: cr_complaint_statuscode,
}>

const enum cr_complaint_cr_category {
"Billing" = 100000001,
"Technical Support" = 100000002,
"Product Quality" = 100000003,
"Delivery" = 100000004,
"Customer Service" = 100000005,
"Other" = 100000006,
}
const enum cr_complaint_cr_prioritycode {
"Low" = 100000001,
"Medium" = 100000002,
"High" = 100000003,
"Critical" = 100000004,
}
const enum cr_complaint_cr_slabreached {
"No" = 0,
"Yes" = 1,
}
const enum cr_complaint_cr_statuscode {
"New" = 100000001,
"In Progress" = 100000002,
"Pending Customer" = 100000003,
"Escalated" = 100000004,
"Resolved" = 100000005,
"Closed" = 100000006,
}
const enum cr_complaint_statecode {
"Active" = 0,
"Inactive" = 1,
}
const enum cr_complaint_statuscode {
"Active" = 1,
"Inactive" = 2,
}

export interface UxAgentDataApi extends BaseUxAgentDataApi<TableRegistrations, EnumRegistrations> {}

export interface GeneratedComponentProps {
    dataApi: UxAgentDataApi;
}

