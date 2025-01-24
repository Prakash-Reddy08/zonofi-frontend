import { TallyCustomerAPI } from './tally-customer-api';
import { TallyProductAPI } from './tally-product-api';
import { TallyVoucherAPI } from './tally-voucher-api';

interface TallyAPIProductsCustomersProps {
  workspaceId: string;
  config: {
    port: string;
    ipAddress: string;
    isSyncMaster: boolean;
    isSyncVoucher: boolean;
  };
}

export const TallyAPIProductsCustomers = async ({
  workspaceId,
  config,
}: TallyAPIProductsCustomersProps) => {
  const { fromDate, toDate } = getTallyFinancialYearRange(config, 'MASTER');

  // @ts-ignore
  const preferences = await window.electron.getPreferences();
  console.log('preferences: ', preferences);
  const PRODUCT_CUSTOMER_ALTERID =
    preferences?.PRODUCT_CUSTOMER_ALTERID?.[workspaceId];
  console.log('PRODUCT_CUSTOMER_ALTERID: ', PRODUCT_CUSTOMER_ALTERID);

  if (config?.port && config?.isSyncMaster) {
    const hostname = config?.ipAddress
      ? `http://${config.ipAddress}:${config.port}`
      : `http://localhost:${config.port}`;

    const { customerGroupsResponse, customersResponse } =
      await TallyCustomerAPI({
        PRODUCT_CUSTOMER_ALTERID,
        hostname,
        workspaceId,
        fromDate,
        toDate,
      });

    const { productsResponse } = await TallyProductAPI({
      PRODUCT_CUSTOMER_ALTERID,
      hostname,
      workspaceId,
      fromDate,
      toDate,
    });

    const productCustomerResponses = [
      customerGroupsResponse,
      customersResponse,
      productsResponse,
    ];

    console.log('productCustomerResponses:', productCustomerResponses);

    let combinedXmlData = `<ENVELOPE><BODY>`;

    productCustomerResponses.forEach((response: any, index: number) => {
      if (response) {
        const dataContent = response
          .match(/<DATA[^>]*>(.*?)<\/DATA>/s)?.[1]
          .trim();
        if (dataContent && dataContent.length > 0) {
          combinedXmlData += `<DATA_${index + 1}>${dataContent}</DATA_${
            index + 1
          }>`;
        }
      }
    });

    combinedXmlData += `</BODY></ENVELOPE>`;

    return combinedXmlData;
  }

  return null;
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
  const { fromDate, toDate } = getTallyFinancialYearRange(config, 'VOUCHER');

  // @ts-ignore
  const preferences = await window.electron.getPreferences();
  console.log('preferences: ', preferences);
  const VOUCHERS_ALTERID = preferences?.VOUCHERS_ALTERID?.[workspaceId];
  console.log('VOUCHERS_ALTERID: ', VOUCHERS_ALTERID);

  if (config?.port && config?.isSyncVoucher) {
    const hostname = config?.ipAddress
      ? `http://${config.ipAddress}:${config.port}`
      : `http://localhost:${config.port}`;

    const { voucherGroupsResponse, vouchersResponse } = await TallyVoucherAPI({
      VOUCHERS_ALTERID,
      hostname,
      workspaceId,
      fromDate,
      toDate,
      uploadVoucherDataCallback,
      voucherInterval: Number(config?.batchSize),
    });

    if (voucherGroupsResponse === null || vouchersResponse === null) {
      return null;
    }

    const vouchersResponses = [voucherGroupsResponse, vouchersResponse];

    console.log('vouchersResponses:', vouchersResponses);

    let combinedXmlData = `<ENVELOPE><BODY>`;

    vouchersResponses.forEach((response: any, index: number) => {
      if (response) {
        const dataContent = response
          .match(/<DATA[^>]*>(.*?)<\/DATA>/s)?.[1]
          .trim();
        if (dataContent && dataContent.length > 0) {
          combinedXmlData += `<DATA_${index + 1}>${dataContent}</DATA_${
            index + 1
          }>`;
        }
      }
    });

    combinedXmlData += `</BODY></ENVELOPE>`;

    return combinedXmlData;
  }

  return null;
};

const getTallyFinancialYearRange = (
  config: any,
  type: 'VOUCHER' | 'MASTER'
) => {
  const today = new Date(),
    currentYear = today.getFullYear();

  const parseDate = (dateStr: string) => {
    const [day, month, year] = dateStr.split('-').map(Number);
    return new Date(year, month - 1, day);
  };

  let startDate;

  // config.startDate
  //   ? parseDate(config.startDate)
  //   : today.getMonth() < 3
  //   ? new Date(currentYear - 1, 3, 1)
  //   : new Date(currentYear, 3, 1);

  if (type === 'MASTER') {
    startDate = config?.startDate
      ? parseDate(config?.startDate)
      : today.getMonth() < 3
      ? new Date(currentYear - 1, 3, 1)
      : new Date(currentYear, 3, 1);
  } else {
    startDate = config?.voucherStartDate
      ? parseDate(config?.voucherStartDate)
      : today.getMonth() < 3
      ? new Date(currentYear - 1, 3, 1)
      : new Date(currentYear, 3, 1);
  }

  // const formatDate = (d) =>
  //   `${String(d.getDate()).padStart(2, '0')}-${String(
  //     d.getMonth() + 1
  //   ).padStart(2, '0')}-${d.getFullYear()}`;

  const formatDate = (d: Date) =>
    `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(
      d.getDate()
    ).padStart(2, '0')}`;

  return { fromDate: formatDate(startDate), toDate: formatDate(today) };
};
