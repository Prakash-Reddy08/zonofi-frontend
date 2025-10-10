import moment from 'moment';
export const getData = (entity, data) => {
  switch (entity) {
    case 'CFA_MASTER':
      return data?.map((i) => {
        return {
          cfaName: i?.supplierName ?? '',
          cfaCode: i?.fulfillmentLocationCode ?? '',
          mobileNumber: i?.phone ?? '',
          email: i?.email ?? '',
          pinCode: i?.postalCode ?? '',
          state: i?.stateCode ?? '',
          city: i?.cityName ?? '',
        };
      });
    case 'DIVISION_MASTER':
      return data?.map((i) => {
        return {
          divisionName: i?.name ?? '',
          divisionCode: i?.code ?? '',
          headDivisionName: i?.headDivisionCode ?? '',
        };
      });
    case 'HEADER_DIVISION_MASTER':
      return data?.map((i) => {
        return {
          headDivisionName: i?.name ?? '',
          headDivisionCode: i?.code ?? '',
        };
      });
    case 'LEDGER_DETAILS':
      return data?.map((item) => {
        return {
          docNumber: item?.docNumber ? item?.docNumber : '',
          customerCode: item?.customerCode ? item?.customerCode : '',
          customerFirmName: item?.customerFirmName
            ? item?.customerFirmName
            : '',
          transactionType: item?.transactionType ? item?.transactionType : '',
          transactionAmount: item?.transactionAmount
            ? item?.transactionAmount
            : '',
          transactionDate: item?.transactionDate
            ? moment(item?.transactionDate).format('YYYY-MM-DD')
            : '',
          docReferenceNumber: item?.docNumberAmountClearedList?.[0]?.docNumber
            ? item?.docNumberAmountClearedList?.[0]?.docNumber
            : '',
          narration: item?.narration ? item?.narration : '',
          transactionReferenceCode: item?.transactionReferenceCode
            ? item?.transactionReferenceCode
            : '',
          invoiceReferenceNumber: item?.invoiceReferenceNumber
            ? item?.invoiceReferenceNumber
            : '',
          clearingDocNumber: item?.clearingDocNumber
            ? item?.clearingDocNumber
            : '',
          clearingDate: item?.clearingDate
            ? moment(item?.clearingDate).format('YYYY-MM-DD')
            : '',
          chequeReferenceNumber: item?.chequeReferenceNumber
            ? item?.chequeReferenceNumber
            : '',
          amountCleared: item?.docNumberAmountClearedList?.[0]?.amountCleared
            ? item?.docNumberAmountClearedList?.[0]?.amountCleared
            : '',
          dueDate: item?.dueDate
            ? moment(item?.dueDate).format('YYYY-MM-DD')
            : '',
          rpOrderNumber: item?.erpOrderNumber ? item?.erpOrderNumber : '',
        };
      });
    case 'PRODUCT_MASTER':
      return data?.map((i) => {
        let cfas = '';
        if (Array.isArray(JSON.parse(i?.divisionCFACodes))) {
          cfas = `"${JSON.parse(i?.divisionCFACodes)
            ?.map((i) => i?.cfaCode)
            ?.join(',')}"`;
        }
        return {
          productName: i?.name ?? '',
          description: i?.shortDescription ?? '',
          skuCode: i?.sku ?? '',
          upcCode: i?.upcCode ?? '',
          hsnCode: i?.hsnCode ?? '',
          headDivisionCode: '',
          divisionCode:
            `"${i?.divisionCFACodes
              ?.map((i) => i?.divisionCode)
              ?.join(',')}"` ?? '',
          manufacturingDate: i?.manufacturingDate
            ? moment(i?.manufacturingDate).format('DD-MM-YYYY')
            : '',
          expiryDate: i?.expiryDate
            ? moment(i?.expiryDate).format('DD-MM-YYYY')
            : '',
          expiryBeforeAfter: i?.bestBeforeOrAfter ?? '',
          expiryPeriod: i?.bestAfter ?? '',
          buyerPrice: i?.listPrice ?? '',
          sellerPrice: i?.PTR ?? '',
          mrp: i?.MRP ?? '',
          taxCategory: i?.taxCategoryCode ?? '',
          minOrderQuantity: i?.minOrderQty ?? '',
          maxOrderQuantity: i?.maxOrderQty ?? '',
          baseUnitOfMeasurement: i?.baseUom ?? '',
          quantity: i?.quantity ?? '',
          packSize: i?.packSize ?? '',
          quantityMultiplier: i?.qtyMultiplier ?? '',
          currentStock: i?.stock ?? '',
          cfaInventory: '',
          sales: i?.sales ?? '',
          inventoryDays: '',
          sortOrder: i?.sortOrder ?? '',
          shelfLife: i?.minRemShelfLife ?? '',
          conditions: i?.condition ?? '',
          warrantyInformation: i?.warrentyInformation ?? '',
          grossWeight: i?.grossWeight ?? '',
          netWeight: i?.grossWeight ?? '',
          volume: i?.volume ?? '',
          cfa: cfas ?? '',
        };
      });
    case 'CUSTOMER_MASTER':
      return data?.map((i) => {
        return {
          firmName: i?.companyName ?? '',
          customerName: i?.name ?? '',
          customerCode: i?.distributorCode ?? '',
          mobileNumber: i?.phone ? i?.phone.slice(3) : '',
          email: i?.email ?? '',
          gstNumber: i?.gstin ?? '',
          cstNumber: i?.CSTNumber ?? '',
          licenseNumber: i?.dlNumber ?? '',
          licenseExpiryDate: i?.dlExpiry ?? '',
          grossCreditLimit: i?.grossCreditLimit ?? '',
          creditLimitPeriod: i?.creditLimitPeriod ?? '',
          cfa: `"${i?.cfa?.map((i) => i?.cfaCode)?.join(',')}"` ?? '',
          division:
            `"${i?.cfa[0]?.divisionCodes?.map((i) => i?.code).join(',')}"` ??
            '',
          addressLine1: i?.address1 ?? '',
          addressLine2: i?.address2 ?? '',
          pinCode: i?.postalCode ?? '',
          state: i?.stateCode ?? '',
          city: i?.cityName ?? '',
          shippingAddressIsSameAsPhysicalAddress: '',
          shippingAddressLine1: i?.shippingAddress1 ?? '',
          shippingAddressLine2: i?.shippingAddress2 ?? '',
          shippingPinCode: i?.pincode ?? '',
          shippingCity: i?.city ?? '',
          shippingState: i?.state ?? '',
        };
      });
    default:
      return {};
  }
};
