import { ProductVariantStateData } from '@zonofi/seller-rtk-store';

export function csvToArray(csvString: string) {
  const lines = csvString.trim().split('\n');
  const headers = lines[0].split(',');

  return lines.slice(1).map((line) => {
    const values = line.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/);
    const obj: Record<string, string> = {};

    headers.forEach((header, index) => {
      let value = values[index]?.trim();

      if (header.trim() === 'CFA' && value) {
        obj[header.trim()] = value.replace(/^"|"$/g, '');
      } else {
        obj[header.trim()] = value || '';
      }
    });
    return obj;
  });
}

export const transformCSVDataToProductVariantData = (
  dataArray: any[]
): ProductVariantStateData[] => {
  return dataArray.map((item, index) => ({
    name: item['Product Name'] || '',
    shortName: item['Product Name'] || '',
    shortDescription: item['Description'] || '',
    sku: item['SKU Code'] || '',
    id: index + 1,
    productId: index + 1,
    taxCategoryCodes: item['Tax Category'] || '',
    packSize: Number(item['Pack Size']) || 1,
    productVariantId: index + 1,
    minOrderQty: Number(item['Min Order Quantity']) || 0,
    maxOrderQty: Number(item['Max Order Quantity']) || 0,
    quantity: Number(item['Quantity']) || 1,
    MRP: Number(item['MRP']) || 0,
    PTR: Number(item['Buyer Price']) || 0,
    manufacturingDate: item['Manufacturing Date']
      ? item['Manufacturing Date']
      : null,
    expiryDate: item['Expiry Date'] ? item['Expiry Date'] : null,
    productVariantPrice: Number(item['Seller Price']) || 0,
    price: Number(item['Seller Price']) || 0,
    expiryBeforeAfter: item['Expiry Before/After'] || '',
    expiryPeriod: item['Expiry Period'] || '',
    baseUnitOfMeasurement: item['Base Unit of Measurement'] || '',
    quantityMultiplier: Number(item['Quantity Multiplier']) || 1,
    currentStock: item['Current Stock'] || '',
    cfaInventory: item['CFA Inventory'] || '',
    sales: item['Sales'] || '',
    inventoryDays: item['Inventory Days'] || '',
    sortOrder: item['Sort Order'] || '',
    shelfLife: item['Shelf Life'] || '',
    conditions: item['Conditions'] || '',
    warrantyInformation: item['Warranty Information'] || '',
    grossWeight: item['Gross Weight'] || 0,
    netWeight: item['Net Weight'] || 0,
    volume: item['Volume'] || 0,
    cfa: item['CFA'] || '',
    upcCode: item['UPC Code'] || '',
    hsnCode: item['HSN Code'] || '',
    headDivisionCode: item['Head Division Code'] || '',
    divisionCode: item['Division Code'] || '',
  }));
};
