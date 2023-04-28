export enum Hierarchy {
    WORKSPACE = 'Workspace',
    DIVISION = 'Division',
    CUSTOMER_GROUPS = 'CustomerGroup',
    CUSTOMER = 'Customer',
}

export interface ConfigSummaryRequest {
    workspaceId: string;
    hierarchy: Hierarchy;
    entityIds: string;
}
