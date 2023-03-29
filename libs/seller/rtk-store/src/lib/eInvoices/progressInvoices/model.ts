export interface UploadInvoicesRequest {
    workspaceId: string;
    onSuccess: () => void;
}

export interface UploadInvoices {
    invoices: any,
    file: any,
    onSuccess: () => void;
}

export interface UpdatedInv {
    id: string;
    status: string;
    errors?: string;
} 