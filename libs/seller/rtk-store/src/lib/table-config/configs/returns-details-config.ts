import { ColumnConfig, ReturnDetailsColumnKey } from '@zonofi/shared';

export const returnDetailsConfig: Record<ReturnDetailsColumnKey, ColumnConfig> = {
    batchNumber: {
        name: 'Batch Number',
    },
    title: {
        name: 'Product Title & SKU Code',
    },
    quantity: {
        name: 'Qty',
        alignment: 'flex-end',
        sortField: 'orderedQty',
    },
    expiryDate: {
        name: 'Expiry Date',
        sortField: 'date'
    },
    invoiceNumber: {
        name: 'Invoice Number'
    },
    pts: {
        name: 'PTS',
        sortField: 'pts'
    },
    category: {
        name: 'Category'
    },
    cfaType: {
        name: 'CFA Type'
    },
    cfaRemarks: {
        name: 'CFA Remarks'
    }
};
