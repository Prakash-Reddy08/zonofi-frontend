import { ColumnConfig, DynamicSegmentsReportColumnKey } from '../../model';

export const DynamicSegmentsReportConfig: Record<
  DynamicSegmentsReportColumnKey,
  ColumnConfig
> = {
  sNo: {
    name: 'S. No',
  },
  segmentsName: {
    name: 'Segments Name',
  },
  description: {
    name: 'Description',
  },
  totalCustomers: {
    name: 'Total Customers',
  },
  actions: {
    name: 'Actions',
    isComponent: true,
    alignment: 'flex-end',
  },
};
