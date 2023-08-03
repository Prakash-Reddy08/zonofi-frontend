import { ColumnConfig, ReturnsAllColumnKey } from '@zonofi/shared';

export const returnsConfig: Record<ReturnsAllColumnKey, ColumnConfig> = {
    returnOrderNo: { name: 'Return Order No.' },
    erpOrderNumber: { name: 'ERP Order No.' },
    date: {
        name: 'Date',
        sortField: 'orderDate',
    },
    status: {
        name: 'Status',
        field: 'status'
    },
    returnAmt: {
        name: 'Return Goods Value ',
        sortField: 'returnAmt',
        alignment: 'flex-end',
    },
    batchCount: {
        name: 'Batch Count',
        sortField: 'batchCount',
        alignment: 'flex-end',
    },
    customerName: {
        name: 'CFA Name',
        field: 'avatarNameStatus'
    },
    download: { name: '', field: '', isActionable: true, isComponent: true, isVisible: true },
};
