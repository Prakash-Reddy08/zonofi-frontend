export interface UploadInvoicesRequest {
    workspaceId: string;
    onSuccess: () => void;
}

export interface UploadInvoicesResponse {
    invoices: any,
}

export interface UpdatedInv {
    id: string;
    status: string;
    errors?: string;
} 