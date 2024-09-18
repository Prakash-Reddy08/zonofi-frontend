import { ColumnConfig, ProductPerformanceReportColumnKey } from '../../model';

export const ProductPerformanceReportConfig: Record<
  ProductPerformanceReportColumnKey,
  ColumnConfig
> = {
  sNo: {
    name: 'S.No',
  },
  sku: {
    name: 'Sku',
  },
  productName: {
    name: 'Product Name',
  },
  category: {
    name: 'Category',
  },
  division: {
    name: 'Division',
  },
  totalOrders: {
    name: 'Total Orders',
  },
  totalQty: {
    name: 'Total Qty',
  },
  totalValue: {
    name: 'Total Value',
  },
  avgSellingPrice: {
    name: 'Avg Selling Price',
  },
};
