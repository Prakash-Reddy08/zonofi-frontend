import { i18nService } from '@zonofi/i18n';
import { ProductVariantStateData } from '@zonofi/seller-rtk-store';
import { useCallback } from 'react';

export const useBulkProductData = () => {
  const processDivisionCFACodes = useCallback(
    (product: ProductVariantStateData) => {
      let divisionCFACodes = [];

      if (!Array.isArray(product?.cfa)) {
        if (product?.cfa) {
          product?.cfa?.split(',')?.forEach((cfaCode) => {
            divisionCFACodes.push({
              cfaCode: cfaCode,
              divisionCode: product?.divisionCode,
              isActive: true,
            });
          });
        } else {
          divisionCFACodes.push({
            divisionCode: product?.divisionCode,
            isActive: true,
          });
        }
      } else {
        divisionCFACodes = product?.cfa?.map((cfa, index) => {
          let cfaMoq = Array.isArray(product?.minOrderQty)
            ? product?.minOrderQty?.[index] || 1
            : product?.minOrderQty || 1;

          return {
            cfaCode: cfa?.fulfillmentLocationCode,
            divisionCode: product?.divisionCode,
            isActive: true,
            ...(cfaMoq ? { minOrderQty: cfaMoq } : {}),
          };
        });
      }

      return divisionCFACodes;
    },
    []
  );

  const processProducts = useCallback(
    (products: ProductVariantStateData[]) => {
      return products.map((product) => {
        const divisionCFACodes = processDivisionCFACodes(product);

        return {
          parentSku: product.sku,
          name: product.name,
          productVariants: [
            {
              name: product.name,
              sku: product.sku,
              sortOrder: product.sortOrder || 0,
              shortName: product.shortName,
              shortDescription: product.shortDescription,
              taxCategoryCode: product.taxCategoryCodes,
              hsnCode: product.hsnCode || '',
              enabled: true,
              baseUom: product.baseUnitOfMeasurement || '',
              packSize: product.packSize,
              minOrderQty: product.minOrderQty || 1,
              maxOrderQty: product.maxOrderQty || 0,
              qtyMultiplier: product.quantityMultiplier || 1,
              grossWeight: product.grossWeight || 0,
              netWeight: product.netWeight || 0,
              volume: product.volume || 0,
              warrentyInformation: product.warrantyInformation || '',
              condition: product.conditions || '',
              facets: [],
              MRP: i18nService.convertToMinorCurrency(product.MRP),
              PTR: i18nService.convertToMinorCurrency(product.PTR),
              price: i18nService.convertToMinorCurrency(
                product.productVariantPrice
              ),
              upcCode: product.upcCode || '',
              stock: product.currentStock || 0,
              ZINS: false,
              listPrice: i18nService.convertToMinorCurrency(product.price),
              sales: product.sales || 0,
              minRemShelfLife: 0,
              expiryDate: product.expiryDate
                ? product.expiryDate.split('-').reverse().join('-')
                : '',
              manufacturingDate: product.manufacturingDate
                ? product.manufacturingDate.split('-').reverse().join('-')
                : '',
              bestBeforeOrAfter: product.expiryBeforeAfter || '',
              bestAfter: `${product.expiryPeriod || ''} Months`,
              ean: '',
              erpId: '',
              erpUOM: '',
              erpPriceUOM: '',
              quantity: product.quantity || 0,
            },
          ],
          customFields: {},
          productAttributes: [
            {
              baseUom: product.baseUnitOfMeasurement || '',
              packSize: product.packSize,
            },
          ],
          divisionCFACodes: [],
        };
      });
    },
    [processDivisionCFACodes]
  );

  return { processProducts };
};
