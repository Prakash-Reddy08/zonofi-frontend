import { TallyCustomerAPI } from './tally-customer-api';
import { TallyProductAPI } from './tally-product-api';
import { TallyVoucherAPI } from './tally-voucher-api';
import { TallyVoucherCustomersAPI } from './tally-voucher-customer-api';
import { TallyAPIVoucherProducts } from './tally-voucher-product-api';

interface TallyAPIProductsCustomersProps {
  workspaceId: string;
  config: {
    port: string;
    ipAddress: string;
    isSyncMaster: boolean;
    isSyncVoucher: boolean;
    isCustomerMaster: boolean;
    isProductMaster: boolean;
  };
}

export const TallyAPIProductsCustomers = async ({
  workspaceId,
  config,
}: TallyAPIProductsCustomersProps) => {
  // @ts-ignore
  const preferences = await window.electron.getPreferences();
  console.log('inside the tally root', preferences);
  const { fromDate: productStartDate, toDate: productToDate } =
    await getTallyFinancialYearRange(config, 'PRODUCT');
  const { fromDate: customerStartDate, toDate: customerToDate } =
    await getTallyFinancialYearRange(config, 'CUSTOMER');

  console.log('preferences: ', preferences);
  const PRODUCT_ALTERID = preferences?.PRODUCT_ALTERID?.[workspaceId];
  console.log('PRODUCT_ALTERID: ', PRODUCT_ALTERID);
  const CUSTOMER_ALTERID = preferences?.CUSTOMER_ALTERID?.[workspaceId];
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

    if (
      preferences?.settings?.isCustomerMaster &&
      !preferences?.settings?.isVoucherCustomerMaster
    ) {
      console.log('iam in customer');
      const customerData = await TallyCustomerAPI({
        CUSTOMER_ALTERID,
        hostname,
        workspaceId : preferences?.userData?.workspaceId,
        fromDate: customerStartDate,
        toDate: customerToDate,
      });

      customersResponse = customerData.customersResponse;
      customerGroupsResponse = customerData.customerGroupsResponse;

      console.log('Updated customersResponse:', customersResponse);

      console.log('customerGroupsResponse', customerGroupsResponse);

      productCustomerResponses.push(customerGroupsResponse, customersResponse);
    }

    if (
      preferences?.settings?.isProductMaster &&
      !preferences?.settings?.isVoucherProductMaster
    ) {
      console.log('iam in product');
      const productData = await TallyProductAPI({
        PRODUCT_ALTERID,
        hostname,
        workspaceId : preferences?.userData?.workspaceId,
        fromDate: productStartDate,
        toDate: productToDate,
      });

      productsResponse = productData.productsResponse;
      productCustomerResponses.push(productsResponse);
    }

    console.log('productCustomerResponses:', productCustomerResponses);

    const validDataMap: Record<string, boolean> = {};

    const hasValidCollectionData = (response: string) =>
      response &&
      /<COLLECTION[^>]*>([\s\S]*?)<\/COLLECTION>/s.test(response) &&
      response.match(/<COLLECTION[^>]*>([\s\S]*?)<\/COLLECTION>/s)?.[1]?.trim()
        .length > 0;

    if (hasValidCollectionData(customersResponse)) {
      validDataMap['customer'] = true;
    }

    if (hasValidCollectionData(productsResponse)) {
      validDataMap['product'] = true;
    }

    if (
      productCustomerResponses.length !== 0 &&
      Object.keys(validDataMap).length > 0
    ) {
      let combinedXmlData = `<ENVELOPE><BODY>`;

      productCustomerResponses.forEach((response: any, index: number) => {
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
      console.log("combinedXmlData",combinedXmlData);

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
}

export const TallyAPIVouchers = async ({
  workspaceId,
  config,
  uploadVoucherDataCallback,
}: TallyAPIVouchersProps) => {
  const { fromDate, toDate } = await getTallyFinancialYearRange(
    config,
    'VOUCHER'
  );
  console.log('hi voucher');

  // @ts-ignore
  const preferences = await window.electron.getPreferences();
  console.log('preferences: ', preferences);
  const VOUCHERS_ALTERID = preferences?.VOUCHERS_ALTERID?.[workspaceId];
  console.log('VOUCHERS_ALTERID: ', VOUCHERS_ALTERID);

  if (preferences?.settings?.port && preferences?.settings?.isSyncVoucher) {
    console.log('iam in voucher');
    const hostname = preferences?.settings?.ipAddress
      ? `http://${preferences?.settings?.ipAddress}:${preferences?.settings?.port}`
      : `http://localhost:${preferences?.settings?.port}`;

    const { voucherGroupsResponse, vouchersResponse } = await TallyVoucherAPI({
      VOUCHERS_ALTERID,
      hostname,
      workspaceId : preferences?.userData?.workspaceId,
      fromDate,
      toDate,
      uploadVoucherDataCallback,
      voucherInterval: Number(preferences?.settings?.batchSize),
    });
  }

  return null;
};

interface TallyAPIVoucherCustomersProps {
  workspaceId: string;
  config: {
    port: string;
    ipAddress: string;
    isSyncMaster: boolean;
    isSyncVoucher: boolean;
    isCustomerMaster: boolean;
    isProductMaster: boolean;
    isVoucherCustomerMaster: boolean;
  };
}

export const TallyVouchersCustomersAPI = async ({
  workspaceId,
  config,
}: TallyAPIVoucherCustomersProps) => {
  const { fromDate: voucherCustomerStartDate, toDate: voucherCustomerToDate } =
    await getTallyFinancialYearRange(config, 'VOUCHERCUSTOMERS');

  // @ts-ignore
  const preferences = await window.electron.getPreferences();
  console.log('preferences: ', preferences);
  const VOUCHERS_CUSTOMERS_ALTERID =
    preferences?.VOUCHERS_CUSTOMERS_ALTERID?.[workspaceId];
  console.log('VOUCHERS_ALTERID: ', VOUCHERS_CUSTOMERS_ALTERID);

  if (
    preferences?.settings?.port &&
    preferences?.settings?.isVoucherCustomerMaster
  ) {
    const hostname = preferences?.settings?.ipAddress
      ? `http://${preferences?.settings?.ipAddress}:${preferences?.settings?.port}`
      : `http://localhost:${preferences?.settings?.port}`;

    let voucherCustomersResponse = '';
    let voucherCustomerGroupsResponse = '';
    let vouchersCustomersResponses: any[] = [];

    const voucherData = await TallyVoucherCustomersAPI({
      VOUCHERS_CUSTOMERS_ALTERID,
      hostname,
      workspaceId : preferences?.userData?.workspaceId,
      fromDate: voucherCustomerStartDate,
      toDate: voucherCustomerToDate,
    });

    voucherCustomerGroupsResponse = voucherData.voucherCustomerGroupsResponse;

    console.log('customerGroupsResponse', voucherCustomerGroupsResponse);

    voucherCustomersResponse = voucherData?.VoucherCustomersResponse;

    console.log('voucherCustomersResponse:', voucherCustomersResponse);

    vouchersCustomersResponses.push(
      voucherCustomerGroupsResponse,
      voucherCustomersResponse
    );

    const validDataMaps: Record<string, boolean> = {};

    const hasValidCollectionData = (response: string) =>
      response &&
      /<COLLECTION[^>]*>([\s\S]*?)<\/COLLECTION>/s.test(response) &&
      response.match(/<COLLECTION[^>]*>([\s\S]*?)<\/COLLECTION>/s)?.[1]?.trim()
        .length > 0;
    if (hasValidCollectionData(voucherCustomersResponse)) {
      validDataMaps['voucherCustomer'] = true;
    }

    if (hasValidCollectionData(voucherCustomersResponse)) {
      let combinedXmlData = `<ENVELOPE><BODY>`;

      // const dataContent = vouchersCustomersResponses.join('')
      //   .match(/<DATA[^>]*>(.*?)<\/DATA>/s)?.[1]
      //   ?.trim();

      if (vouchersCustomersResponses.length !== 0) {
        let combinedXmlData = `<ENVELOPE><BODY>`;

        vouchersCustomersResponses.forEach((response: any, index: number) => {
          if (response) {
            const dataContent = response
              .match(/<DATA[^>]*>(.*?)<\/DATA>/s)?.[1]
              ?.trim();
            if (dataContent && dataContent?.length > 0) {
              combinedXmlData += `<DATA_${index + 1}>${dataContent}</DATA_${
                index + 1
              }>`;
            }
          }
        });

        combinedXmlData += `</BODY></ENVELOPE>`;

        return {
          XmlDataVouchersCustomers: combinedXmlData,
          validDataMaps: { voucherCustomer: true },
        };
      }

      return {
        XmlDataVouchersCustomers: null,
        validDataMaps: { voucherCustomer: false },
      };
    }
  }

  return {
    XmlDataVouchersCustomers: null,
    validDataMaps: { voucherCustomer: false },
  };
};
interface TallyAPIVoucherProductsProps {
  workspaceId: string;
  config: {
    port: string;
    ipAddress: string;
    isVoucherProductMaster: boolean;
  };
}

export const TallyAPIVouchersProducts = async ({
  workspaceId,
  config,
}: TallyAPIVoucherProductsProps) => {
  const { fromDate: voucherProductStartDate, toDate: voucherProductToDate } =
    await getTallyFinancialYearRange(config, 'VOUCHERPRODUCTS');

  // @ts-ignore
  const preferences = await window.electron.getPreferences();
  console.log('preferences: ', preferences);
  const VOUCHER_PRODUCTS_ALTERID =
    preferences?.VOUCHER_PRODUCTS_ALTERID?.[workspaceId];
  console.log('VOUCHER_PRODUCTS_ALTERID: ', VOUCHER_PRODUCTS_ALTERID);

  if (preferences?.settings?.port) {
    const hostname = preferences?.settings?.ipAddress
      ? `http://${preferences?.settings?.ipAddress}:${preferences?.settings?.port}`
      : `http://localhost:${preferences?.settings?.port}`;

    let voucherProductsResponse = '';

    if (preferences?.settings?.isVoucherProductMaster) {
      const response = await TallyAPIVoucherProducts({
        VOUCHER_PRODUCTS_ALTERID,
        hostname,
        workspaceId : preferences?.userData?.workspaceId,
        fromDate: voucherProductStartDate,
        toDate: voucherProductToDate,
      });

      voucherProductsResponse = response.voucherProductsResponse;
    }

    console.log('voucherProductsResponse:', voucherProductsResponse);

    const validDataMapped: Record<string, boolean> = {};

    const hasValidCollectionData = (response: string) =>
      response &&
      /<COLLECTION[^>]*>([\s\S]*?)<\/COLLECTION>/s.test(response) &&
      response.match(/<COLLECTION[^>]*>([\s\S]*?)<\/COLLECTION>/s)?.[1]?.trim()
        .length > 0;

    if (hasValidCollectionData(voucherProductsResponse)) {
      validDataMapped['voucherProducts'] = true;
    }

    if (
      voucherProductsResponse.length !== 0 &&
      Object.keys(validDataMapped).length > 0
    ) {
      let combinedXmlData = `<ENVELOPE><BODY>`;

      const dataContent = voucherProductsResponse
        .match(/<DATA[^>]*>(.*?)<\/DATA>/s)?.[1]
        ?.trim();

      if (dataContent && dataContent.length > 0) {
        combinedXmlData += `<DATA_1>${dataContent}</DATA_1>`;
      }

      combinedXmlData += `</BODY></ENVELOPE>`;

      return {
        voucherProductsData: combinedXmlData,
        validDataMapped,
      };
    }

    return { voucherProductsData: null, validDataMapped: null };
  }

  return { voucherProductsData: null, validDataMapped: null };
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
