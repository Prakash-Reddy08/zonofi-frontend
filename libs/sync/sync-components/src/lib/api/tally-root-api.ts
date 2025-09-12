import { TallyCustomerAPI } from './tally-customer-api';
import { TallyProductAPI } from './tally-product-api';
import { TallyVoucherAPI } from './tally-voucher-api';
import { TallyVoucherCustomersAPI } from './tally-voucher-customer-api';
import { TallyAPIVoucherProducts } from './tally-voucher-product-api';

const hasStockItem = (response: string) =>
  response &&
  /<COLLECTION[^>]*>([\s\S]*?)<\/COLLECTION>/s.test(response) &&
  /<STOCKITEM\b[^>]*>/.test(
    response.match(/<COLLECTION[^>]*>([\s\S]*?)<\/COLLECTION>/s)?.[1] || ''
  );

const hasLedger = (response: string) =>
  response &&
  /<COLLECTION[^>]*>([\s\S]*?)<\/COLLECTION>/s.test(response) &&
  /<LEDGER\b[^>]*>/.test(
    response.match(/<COLLECTION[^>]*>([\s\S]*?)<\/COLLECTION>/s)?.[1] || ''
  );

interface TallyAPIProductsCustomersProps {
  workspaceId: string;
  config: {
    port: string;
    ipAddress: string;
    isSyncMaster: boolean;
    isSyncVoucher: boolean;
    isCustomerMaster: boolean;
    isProductMaster: boolean;
    isVoucherProductMaster: boolean;
    isVoucherCustomerMaster: boolean;
  };
  selectedCompany: string;
  selectedCompanyGuid?: string;
}

export const TallyAPIProductsCustomers = async ({
  workspaceId,
  config,
  selectedCompany,
  selectedCompanyGuid,
}: TallyAPIProductsCustomersProps) => {
  // @ts-ignore
  const preferences = await window.electron.getPreferences();
  console.log('inside the tally root', preferences);
  const { fromDate: productStartDate, toDate: productToDate } =
    await getTallyFinancialYearRange(config, 'PRODUCT');
  const { fromDate: customerStartDate, toDate: customerToDate } =
    await getTallyFinancialYearRange(config, 'CUSTOMER');
  const companyNamePrev = preferences?.settings?.companyNamePrev;

  console.log('preferences: ', preferences);
  const PRODUCT_ALTERID =
    preferences?.PRODUCT_ALTERID?.[workspaceId]?.[companyNamePrev];
  console.log('PRODUCT_ALTERID: ', PRODUCT_ALTERID);
  const CUSTOMER_ALTERID =
    preferences?.CUSTOMER_ALTERID?.[workspaceId]?.[companyNamePrev];
  console.log('CUSTOMER_ALTERID: ', CUSTOMER_ALTERID);

  if (preferences?.settings?.port) {
    console.log('config', preferences?.settings?.port);
    console.log('config', preferences?.settings?.ipAddress);
    const hostname = preferences?.settings?.ipAddress
      ? `http://${preferences?.settings?.ipAddress}:${preferences?.settings?.port}`
      : `http://localhost:${preferences?.settings?.port}`;

    let productCustomerResponses: any[] = [];
    let customersResponse = '';
    let customerGroupsResponse = '';
    let productsResponse = '';

    const isSyncCustomers =
      preferences?.settings?.isCustomerMaster &&
      !preferences?.settings?.isVoucherCustomerMaster;

    if (isSyncCustomers) {
      if (
        CUSTOMER_ALTERID &&
        CUSTOMER_ALTERID !== undefined &&
        CUSTOMER_ALTERID > '0'
      ) {
        const {
          customerGroupsResponse: groupsResponse,
          customersResponse: custResponse,
        } = await TallyCustomerAPI({
          CUSTOMER_ALTERID,
          hostname,
          workspaceId,
          fromDate: customerStartDate,
          toDate: customerToDate,
          companyName: selectedCompany,
        });
        customerGroupsResponse = groupsResponse;
        customersResponse = custResponse;
      } else {
        const {
          customerGroupsResponse: groupsResponse,
          customersResponse: custResponse,
        } = await TallyCustomerAPI({
          CUSTOMER_ALTERID: '0',
          hostname,
          workspaceId,
          fromDate: customerStartDate,
          toDate: customerToDate,
          companyName: selectedCompany,
        });
        customerGroupsResponse = groupsResponse;
        customersResponse = custResponse;
      }
    }

    const isSyncProducts =
      preferences?.settings?.isProductMaster &&
      !preferences?.settings?.isVoucherProductMaster;

    if (isSyncProducts) {
      if (
        PRODUCT_ALTERID &&
        PRODUCT_ALTERID !== undefined &&
        PRODUCT_ALTERID > '0'
      ) {
        const data = await TallyProductAPI({
          PRODUCT_ALTERID,
          hostname,
          workspaceId,
          fromDate: productStartDate,
          toDate: productToDate,
          companyName: selectedCompany,
        });
        productsResponse = data.productsResponse;
      } else {
        const data = await TallyProductAPI({
          PRODUCT_ALTERID: '0',
          hostname,
          workspaceId,
          fromDate: productStartDate,
          toDate: productToDate,
          companyName: selectedCompany,
        });
        productsResponse = data.productsResponse;
      }
    }
    if (customerGroupsResponse) {
      productCustomerResponses.push(customerGroupsResponse);
    }

    if (customersResponse) {
      productCustomerResponses.push(customersResponse);
    }
    if (productsResponse) {
      productCustomerResponses.push(productsResponse);
    }

    const validDataMap: Record<string, boolean> = {};

    if (hasLedger(customersResponse)) {
      validDataMap['customer'] = true;
    }

    if (hasStockItem(productsResponse)) {
      validDataMap['product'] = true;
    }

    if (
      productCustomerResponses.length !== 0 &&
      Object.keys(validDataMap).length > 0
    ) {
      let combinedXmlData = `<ENVELOPE><BODY>`;

      productCustomerResponses.forEach((response, index) => {
        if (response) {
          const dataContent = response
            .match(/<DATA[^>]*>(.*?)<\/DATA>/s)?.[1]
            ?.trim();
          if (dataContent && dataContent.length > 0) {
            combinedXmlData += `<DATA_${index + 1}>${dataContent}</DATA_${
              index + 1
            }>`;
          }
        }
      });

      combinedXmlData += `</BODY></ENVELOPE>`;
      console.log('combinedXmlData', combinedXmlData);

      return {
        combinedXmlDataProductsCustomers: combinedXmlData,
        validDataMap,
      };
    }

    return { combinedXmlDataProductsCustomers: null, validDataMap: null };
  }

  return { combinedXmlDataProductsCustomers: null, validDataMap: null };
};

interface TallyAPIVouchersProps {
  workspaceId: string;
  config: {
    port: string;
    ipAddress: string;
    batchSize: number;
    isSyncMaster: boolean;
    isSyncVoucher: boolean;
  };
  uploadVoucherDataCallback: (data: any) => Promise<any>;
  selectedCompany?: string;
  selectedCompanyGuid?: string;
}

export const TallyAPIVouchers = async ({
  workspaceId,
  config,
  selectedCompany,
  selectedCompanyGuid,
  uploadVoucherDataCallback,
}: TallyAPIVouchersProps) => {
  const { fromDate, toDate } = await getTallyFinancialYearRange(
    config,
    'VOUCHER'
  );

  // @ts-ignore
  const preferences = await window.electron.getPreferences();
  console.log('preferences: ', preferences);

  const companyNamePrev = preferences?.settings?.companyNamePrev;

  const VOUCHERS_ALTERID =
    preferences?.VOUCHERS_ALTERID?.[workspaceId]?.[companyNamePrev];
  console.log('VOUCHERS_ALTERID: ', VOUCHERS_ALTERID);

  if (preferences?.settings?.port && preferences?.settings?.isSyncVoucher) {
    const hostname = preferences?.settings?.ipAddress
      ? `http://${preferences?.settings?.ipAddress}:${preferences?.settings?.port}`
      : `http://localhost:${preferences?.settings?.port}`;

    const voucherResult = await TallyVoucherAPI({
      VOUCHERS_ALTERID,
      hostname,
      workspaceId: preferences?.userData?.workspaceId,
      fromDate,
      toDate,
      companyName: selectedCompany,
      companyGuid: companyNamePrev,
      uploadVoucherDataCallback,
      voucherInterval: Number(preferences?.settings?.batchSize),
      voucherStartDate: preferences?.settings?.voucherStartDate,
    });
  }

  return null;
};

interface TallyAPIVoucherProductsCustomersProps {
  workspaceId: string;
  config: {
    port: string;
    ipAddress: string;
    isSyncMaster: boolean;
    isSyncVoucher: boolean;
    isCustomerMaster: boolean;
    isProductMaster: boolean;
    isVoucherProductMaster: boolean;
    isVoucherCustomerMaster: boolean;
  };
  selectedCompany?: string;
  selectedCompanyGuid?: string;
}

export const TallyVouchersProductsCustomersAPI = async ({
  workspaceId,
  config,
  selectedCompany,
  selectedCompanyGuid,
}: TallyAPIVoucherProductsCustomersProps) => {
  // @ts-ignore
  const preferences = await window.electron.getPreferences();
  console.log('preferences: ', preferences);

  const companyNamePrev = preferences?.settings?.companyNamePrev;

  const VOUCHERS_CUSTOMERS_ALTERID =
    preferences?.VOUCHERS_CUSTOMERS_ALTERID?.[workspaceId]?.[companyNamePrev];
  const VOUCHERS_PRODUCTS_ALTERID =
    preferences?.VOUCHERS_PRODUCTS_ALTERID?.[workspaceId]?.[companyNamePrev];

  const { fromDate: voucherCustomerStartDate, toDate: voucherCustomerToDate } =
    await getTallyFinancialYearRange(config, 'VOUCHERCUSTOMERS');
  const { fromDate: voucherProductStartDate, toDate: voucherProductToDate } =
    await getTallyFinancialYearRange(config, 'VOUCHERPRODUCTS');

  if (preferences?.settings?.port) {
    const hostname = preferences?.settings?.ipAddress
      ? `http://${preferences?.settings?.ipAddress}:${preferences?.settings?.port}`
      : `http://localhost:${preferences?.settings?.port}`;

    let vouchersProductsCustomersResponses: any[] = [];
    let voucherCustomersResponse = '';
    let voucherCustomerGroupsResponse = '';
    let voucherProductsResponse = '';

    // Fetch Voucher Customers
    if (preferences?.settings?.isVoucherCustomerMaster) {
      const voucherCustomerData = await TallyVoucherCustomersAPI({
        VOUCHERS_CUSTOMERS_ALTERID,
        hostname,
        workspaceId: preferences?.userData?.workspaceId,
        fromDate: voucherCustomerStartDate,
        toDate: voucherCustomerToDate,
        companyName: selectedCompany,
        companyGuid: companyNamePrev,
      });

      voucherCustomerGroupsResponse =
        voucherCustomerData.voucherCustomerGroupsResponse;
      voucherCustomersResponse = voucherCustomerData.VoucherCustomersResponse;

      console.log(
        'voucherCustomerGroupsResponse:',
        voucherCustomerGroupsResponse
      );
      console.log('voucherCustomersResponse:', voucherCustomersResponse);

      vouchersProductsCustomersResponses.push(
        voucherCustomerGroupsResponse,
        voucherCustomersResponse
      );
    }

    // Fetch Voucher Products
    if (preferences?.settings?.isVoucherProductMaster) {
      const voucherProductData = await TallyAPIVoucherProducts({
        VOUCHERS_PRODUCTS_ALTERID,
        hostname,
        workspaceId: preferences?.userData?.workspaceId,
        fromDate: voucherProductStartDate,
        toDate: voucherProductToDate,
        companyName: selectedCompany,
        companyGuid: companyNamePrev,
      });

      voucherProductsResponse = voucherProductData.voucherProductsResponse;
      console.log('voucherProductsResponse:', voucherProductsResponse);

      vouchersProductsCustomersResponses.push(voucherProductsResponse);
    }

    console.log(
      'vouchersProductsCustomersResponses:',
      vouchersProductsCustomersResponses
    );

    const validDataMaps: Record<string, boolean> = {};

    if (hasLedger(voucherCustomersResponse)) {
      validDataMaps['voucherCustomer'] = true;
    }
    if (hasStockItem(voucherProductsResponse)) {
      validDataMaps['voucherProduct'] = true;
    }

    if (
      vouchersProductsCustomersResponses.length !== 0 &&
      Object.keys(validDataMaps).length > 0
    ) {
      let combinedXmlData = `<ENVELOPE><BODY>`;

      vouchersProductsCustomersResponses.forEach((response: string) => {
        if (response) {
          try {
            const dataContent = response
              .match(/<DATA[^>]*>(.*?)<\/DATA>/s)?.[1]
              ?.trim();
            if (dataContent && dataContent.length > 0) {
              combinedXmlData += `<DATA>${dataContent}</DATA>`;
            }
          } catch (error) {
            console.error('Error processing response:', error);
          }
        }
      });

      combinedXmlData += `</BODY></ENVELOPE>`;
      console.log('combinedXmlData:', combinedXmlData);

      return {
        combinedXmlDataVouchersProductsCustomers: combinedXmlData,
        validDataMaps,
      };
    }

    return {
      combinedXmlDataVouchersProductsCustomers: null,
      validDataMaps: null,
    };
  }

  return { combinedXmlDataVouchersProductsCustomers: null, validDataMap: null };
};

const getTallyFinancialYearRange = async (
  config: any,
  type:
    | 'VOUCHER'
    | 'PRODUCT'
    | 'CUSTOMER'
    | 'VOUCHERCUSTOMERS'
    | 'VOUCHERPRODUCTS'
) => {
  const today = new Date();
  const currentYear = today.getFullYear();
  // @ts-ignore
  const preferences = await window.electron.getPreferences();
  const parseDate = (dateStr: string) => {
    const year = Number(dateStr.substring(0, 4));
    const month = Number(dateStr.substring(4, 6)) - 1;
    const day = Number(dateStr.substring(6, 8));
    return new Date(year, month, day);
  };

  let startDate;

  if (type === 'PRODUCT') {
    startDate = preferences?.settings?.productStartDate
      ? parseDate(preferences?.settings?.productStartDate)
      : today.getMonth() < 3
      ? new Date(currentYear - 1, 3, 1)
      : new Date(currentYear, 3, 1);
  } else if (type === 'CUSTOMER') {
    startDate = preferences?.settings?.customerStartDate
      ? parseDate(preferences?.settings?.customerStartDate)
      : today.getMonth() < 3
      ? new Date(currentYear - 1, 3, 1)
      : new Date(currentYear, 3, 1);
  } else if (type === 'VOUCHERCUSTOMERS') {
    startDate = preferences?.settings?.voucherCustomerStartDate
      ? parseDate(preferences?.settings?.voucherCustomerStartDate)
      : today.getMonth() < 3
      ? new Date(currentYear - 1, 3, 1)
      : new Date(currentYear, 3, 1);
  } else if (type === 'VOUCHERPRODUCTS') {
    startDate = preferences?.settings?.voucherProductStartDate
      ? parseDate(preferences?.settings?.voucherProductStartDate)
      : today.getMonth() < 3
      ? new Date(currentYear - 1, 3, 1)
      : new Date(currentYear, 3, 1);
  } else {
    startDate = preferences?.settings?.voucherStartDate
      ? parseDate(preferences?.settings?.voucherStartDate)
      : today.getMonth() < 3
      ? new Date(currentYear - 1, 3, 1)
      : new Date(currentYear, 3, 1);
  }

  const formatDate = (d: Date) =>
    `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(
      d.getDate()
    ).padStart(2, '0')}`;

  return { fromDate: formatDate(startDate), toDate: formatDate(today) };
};
