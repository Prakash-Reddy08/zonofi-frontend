import { ProductVariants } from '@zonofi/seller-rtk-store';
import { getFormattedAmount } from '@zonofi/shared';

interface GenerateProductScreenExportDataProps {
  selectedRows: ProductVariants[];
}

const useGenerateProductScreenExportData = ({
  selectedRows,
}: GenerateProductScreenExportDataProps): Array<any> => {
  const headerArray = [
    'SKU Code',
    'Product Title',
    'PTS',
    'PTR',
    'Current Stock',
    'Margin',
    'Pack Size',
  ];

  const exportData = [];
  //   exportData.push(headerArray);

  selectedRows.forEach((item: ProductVariants) => {
    const selectedItemDataArray = {
      sku: item?.sku,
      name: item?.name,
      pts: getFormattedAmount((item.price ?? 0) / 100),
      ptr: getFormattedAmount((item.PTR ?? 0) / 100),
      currentStock: item?.stock,
      margin: getFormattedAmount((item?.PTR - item?.price) / 100),
      packSize: item.packSize ?? '1',
    };
    exportData.push(selectedItemDataArray);
  });

  return exportData;
};

export default useGenerateProductScreenExportData;
