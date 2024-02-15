import { BulkImportsColumnKey, ColumnConfig } from '@zonofi/shared';

export const bulkImportsConfig: Record<BulkImportsColumnKey, ColumnConfig> = {
  sNO: {
    name: 'S.No',
    field: 'serialNumber',
  },
  fileName: { name: 'File Name', field: 'textWithImage', isHyperlink: true },
  timeOfUpload: { name: 'Time Of Upload' },
  taskType: {
    name: 'Task Type',
    field: 'taskType',
  },
  noOfRecords: {
    name: 'No.of.Records',
  },
  processed: {
    name: 'Processed',
  },
  uploaded: {
    name: 'Successful',
  },
  failed: {
    name: 'Failed',
  },
  taskStatus: {
    name: 'Task Status',
  },
  actions: {
    name: '',
    field: 'component',
  },
};
