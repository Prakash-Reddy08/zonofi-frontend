import { TallyCustomerAPI } from './tally-customer-api';
import { TallyProductAPI } from './tally-product-api';
import { TallyVoucherAPI } from './tally-voucher-api';
import { TallyVoucherCustomersAPI } from './tally-voucher-customer-api';
import { TallyTrialBalanceAPI } from './tally-trial-balance-api';
import { TallyAPIVoucherProducts } from './tally-voucher-product-api';
import { getMappedWorkspaceId } from '../helpers/workspace-helpers';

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
    isSyncCustomerMaster: boolean;
    isProductMaster: boolean;
    isSyncVoucherProductMaster: boolean;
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
  const companyNamePrev = preferences?.settings?.companyNamePrev;
  const selectedCompanyName = selectedCompany || companyNamePrev || '';
  const { fromDate: productStartDate, toDate: productToDate } =
    await getTallyFinancialYearRange(config, 'PRODUCT', selectedCompanyName);
  const { fromDate: customerStartDate, toDate: customerToDate } =
    await getTallyFinancialYearRange(config, 'CUSTOMER', selectedCompanyName);
  const companies = Array.isArray(preferences?.settings?.companies)
    ? preferences.settings.companies
    : [];
  const companySettings =
    companies.find((company: any) => company?.name === selectedCompanyName) ||
    companies.find((company: any) => company?.name === companyNamePrev) ||
    {};
  // Get mapped workspaceId for the company
  const defaultWorkspaceId = preferences?.userData?.workspaceId || workspaceId;
  const mappedWorkspaceId = await getMappedWorkspaceId(
    selectedCompanyName,
    defaultWorkspaceId
  );

  console.log('preferences: ', preferences);
  const PRODUCT_ALTERID =
    companySettings?.alterIds?.mapping?.product_alterid ??
    companySettings?.alterIds?.mapping?.temp_product_alterid;
  console.log('PRODUCT_ALTERID: ', PRODUCT_ALTERID);
  const CUSTOMER_ALTERID =
    companySettings?.alterIds?.mapping?.customer_alterid ??
    companySettings?.alterIds?.mapping?.temp_customer_alterid;

  let trialBalanceResponse: string | null = null;
  let trialBalanceXmlResponse: string | null = null;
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
    let customerTrialBalanceResponse = null;

    const isSyncCustomers =
      companySettings?.isSyncCustomerMaster ??
      preferences?.settings?.isSyncCustomerMaster;
    if (isSyncCustomers) {
      if (Number(CUSTOMER_ALTERID) > 0) {
        const {
          customerGroupsResponse: groupsResponse,
          customersResponse: custResponse,
          // trialBalanceResponse,
        } = await TallyCustomerAPI({
          CUSTOMER_ALTERID,
          hostname,
          workspaceId: mappedWorkspaceId,
          fromDate: customerStartDate,
          toDate: customerToDate,
          companyName: selectedCompany,
        });
        customerGroupsResponse = groupsResponse;
        customersResponse = custResponse;
        // customerTrialBalanceResponse = trialBalanceResponse;
      } else {
        const {
          customerGroupsResponse: groupsResponse,
          customersResponse: custResponse,
          // trialBalanceResponse,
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
        // customerTrialBalanceResponse = trialBalanceResponse;
      }
    }

    const isSyncProducts =
      companySettings?.isProductMaster ??
      preferences?.settings?.isProductMaster;

    if (isSyncProducts) {
      if (Number(PRODUCT_ALTERID) > 0) {
        const data = await TallyProductAPI({
          PRODUCT_ALTERID,
          hostname,
          workspaceId: mappedWorkspaceId,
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
      let hasValidData = false;

      productCustomerResponses.forEach((response, index) => {
        if (response) {
          const dataContent = response
            .match(/<DATA[^>]*>(.*?)<\/DATA>/s)?.[1]
            ?.trim();
          if (dataContent && dataContent.length > 0) {
            combinedXmlData += `<DATA_${index + 1}>${dataContent}</DATA_${
              index + 1
            }>`;
            hasValidData = true;
          }
        }
      });

      combinedXmlData += `</BODY></ENVELOPE>`;
      console.log('combinedXmlData', combinedXmlData);

      // Only return combined XML if it contains actual data
      if (hasValidData) {
        return {
          combinedXmlDataProductsCustomers: combinedXmlData,
          validDataMap,
          trialBalanceResponse: trialBalanceResponse,
        };
      }
    }

    return {
      combinedXmlDataProductsCustomers: null,
      validDataMap: null,
      trialBalanceResponse: trialBalanceResponse,
    };
  }

  return {
    combinedXmlDataProductsCustomers: null,
    validDataMap: null,
    trialBalanceResponse: trialBalanceResponse,
  };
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
  // @ts-ignore
  const preferences = await window.electron.getPreferences();
  console.log('preferences: ', preferences);

  const companyNamePrev = preferences?.settings?.companyNamePrev;
  const selectedCompanyName = selectedCompany || companyNamePrev || '';
  const { fromDate, toDate } = await getTallyFinancialYearRange(
    config,
    'VOUCHER',
    selectedCompanyName
  );
  const companies = Array.isArray(preferences?.settings?.companies)
    ? preferences.settings.companies
    : [];
  const companySettings =
    companies.find((company: any) => company?.name === selectedCompanyName) ||
    companies.find((company: any) => company?.name === companyNamePrev) ||
    {};

  // Get mapped workspaceId for the company
  const defaultWorkspaceId = preferences?.userData?.workspaceId || workspaceId;
  const mappedWorkspaceId = await getMappedWorkspaceId(
    selectedCompanyName,
    defaultWorkspaceId
  );

  const VOUCHERS_ALTERID =
    companySettings?.alterIds?.mapping?.voucher_alterid ??
    companySettings?.alterIds?.mapping?.temp_vouchers_alterid;
  console.log('VOUCHERS_ALTERID: ', VOUCHERS_ALTERID);

  if (
    preferences?.settings?.port &&
    (companySettings?.isSyncVoucher ?? preferences?.settings?.isSyncVoucher)
  ) {
    const hostname = preferences?.settings?.ipAddress
      ? `http://${preferences?.settings?.ipAddress}:${preferences?.settings?.port}`
      : `http://localhost:${preferences?.settings?.port}`;

    const voucherResult = await TallyVoucherAPI({
      VOUCHERS_ALTERID,
      hostname,
      workspaceId: mappedWorkspaceId,
      fromDate,
      toDate,
      companyName: selectedCompany,
      companyGuid: companyNamePrev,
      uploadVoucherDataCallback,
      voucherInterval: Number(preferences?.settings?.batchSize),
      startDate: companySettings?.startDate || preferences?.settings?.startDate,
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
    isSyncCustomerMaster: boolean;
    isProductMaster: boolean;
    isSyncVoucherProductMaster: boolean;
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
  const selectedCompanyName = selectedCompany || companyNamePrev || '';
  const companies = Array.isArray(preferences?.settings?.companies)
    ? preferences.settings.companies
    : [];
  const companySettings =
    companies.find((company: any) => company?.name === selectedCompanyName) ||
    companies.find((company: any) => company?.name === companyNamePrev) ||
    {};

  // Get mapped workspaceId for the company
  const defaultWorkspaceId = preferences?.userData?.workspaceId || workspaceId;
  const mappedWorkspaceId = await getMappedWorkspaceId(
    selectedCompanyName,
    defaultWorkspaceId
  );
  const VOUCHERS_CUSTOMERS_ALTERID =
    companySettings?.alterIds?.mapping?.voucher_customer_alterid ??
    companySettings?.alterIds?.mapping?.temp_voucher_customers_alterid;
  const VOUCHERS_PRODUCTS_ALTERID =
    companySettings?.alterIds?.mapping?.voucher_product_alterid ??
    companySettings?.alterIds?.mapping?.temp_voucher_products_alterid;

  const { fromDate: voucherCustomerStartDate, toDate: voucherCustomerToDate } =
    await getTallyFinancialYearRange(
      config,
      'VOUCHERCUSTOMERS',
      selectedCompanyName
    );
  const { fromDate: voucherProductStartDate, toDate: voucherProductToDate } =
    await getTallyFinancialYearRange(
      config,
      'VOUCHERPRODUCTS',
      selectedCompanyName
    );

  let voucherCustomerTrialBalanceResponse: string | null = null;

  if (preferences?.settings?.port) {
    const hostname = preferences?.settings?.ipAddress
      ? `http://${preferences?.settings?.ipAddress}:${preferences?.settings?.port}`
      : `http://localhost:${preferences?.settings?.port}`;

    let vouchersProductsCustomersResponses: any[] = [];
    let voucherCustomersResponse = '';
    let voucherCustomerGroupsResponse = '';
    let voucherProductsResponse = '';
    let voucherCustomerTrialBalanceResponse: string | null = null;

    // Fetch Voucher Customers
    if (
      companySettings?.isVoucherCustomerMaster ??
      preferences?.settings?.isVoucherCustomerMaster
    ) {
      const voucherCustomerData = await TallyVoucherCustomersAPI({
        VOUCHERS_CUSTOMERS_ALTERID,
        hostname,
        workspaceId: mappedWorkspaceId,
        fromDate: voucherCustomerStartDate,
        toDate: voucherCustomerToDate,
        companyName: selectedCompany,
        companyGuid: companyNamePrev,
      });

      voucherCustomerGroupsResponse =
        voucherCustomerData.voucherCustomerGroupsResponse;
      voucherCustomersResponse = voucherCustomerData.VoucherCustomersResponse;
      // voucherCustomerTrialBalanceResponse =
      //   voucherCustomerData.trialBalanceResponse;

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
    if (
      companySettings?.isSyncVoucherProductMaster ??
      preferences?.settings?.isSyncVoucherProductMaster
    ) {
      const voucherProductData = await TallyAPIVoucherProducts({
        VOUCHERS_PRODUCTS_ALTERID,
        hostname,
        workspaceId: mappedWorkspaceId,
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
      let hasValidData = false;

      vouchersProductsCustomersResponses.forEach((response: string) => {
        if (response) {
          try {
            const dataContent = response
              .match(/<DATA[^>]*>(.*?)<\/DATA>/s)?.[1]
              ?.trim();
            if (dataContent && dataContent.length > 0) {
              combinedXmlData += `<DATA>${dataContent}</DATA>`;
              hasValidData = true;
            }
          } catch (error) {
            console.error('Error processing response:', error);
          }
        }
      });

      combinedXmlData += `</BODY></ENVELOPE>`;
      console.log('combinedXmlData:', combinedXmlData);

      // Only return combined XML if it contains actual data
      if (hasValidData) {
        return {
          combinedXmlDataVouchersProductsCustomers: combinedXmlData,
          validDataMaps,
          trialBalanceResponse: voucherCustomerTrialBalanceResponse,
        };
      }
    }

    return {
      combinedXmlDataVouchersProductsCustomers: null,
      validDataMaps: null,
      trialBalanceResponse: voucherCustomerTrialBalanceResponse,
    };
  }

  return {
    combinedXmlDataVouchersProductsCustomers: null,
    validDataMap: null,
    trialBalanceResponse: voucherCustomerTrialBalanceResponse,
  };
};

interface TallyTrialBalanceAPIWrapperProps {
  workspaceId: string;
  config: {
    port: string;
    ipAddress: string;
    isSyncMaster: boolean;
    isSyncVoucher: boolean;
    isSyncCustomerMaster: boolean;
    isProductMaster: boolean;
    isSyncVoucherProductMaster: boolean;
    isVoucherCustomerMaster: boolean;
  };
  selectedCompany?: string;
  selectedCompanyGuid?: string;
}

export const TallyTrialBalanceAPIWrapper = async ({
  workspaceId,
  config,
  selectedCompany,
  selectedCompanyGuid,
}: TallyTrialBalanceAPIWrapperProps) => {
  // @ts-ignore
  const preferences = await window.electron.getPreferences();
  console.log('preferences for TallyTrialBalanceAPI: ', preferences);

  const companyNamePrev = preferences?.settings?.companyNamePrev;
  const selectedCompanyName = selectedCompany || companyNamePrev || '';
  const companies = Array.isArray(preferences?.settings?.companies)
    ? preferences.settings.companies
    : [];
  const companySettings =
    companies.find((company: any) => company?.name === selectedCompanyName) ||
    companies.find((company: any) => company?.name === companyNamePrev) ||
    {};

  // Get mapped workspaceId for the company
  const defaultWorkspaceId = preferences?.userData?.workspaceId || workspaceId;
  const mappedWorkspaceId = await getMappedWorkspaceId(
    selectedCompanyName,
    defaultWorkspaceId
  );

  const CUSTOMER_ALTERID =
    companySettings?.alterIds?.mapping?.customer_alterid ??
    companySettings?.alterIds?.mapping?.temp_customer_alterid;

  const { fromDate: customerStartDate, toDate: customerToDate } =
    await getTallyFinancialYearRange(config, 'CUSTOMER', selectedCompanyName);

  let trialBalanceXmlResponse: any;

  if (preferences?.settings?.port) {
    const hostname = preferences?.settings?.ipAddress
      ? `http://${preferences?.settings?.ipAddress}:${preferences?.settings?.port}`
      : `http://localhost:${preferences?.settings?.port}`;

    let trialBalanceResponses: any[] = [];

    const trialBalanceData = await TallyTrialBalanceAPI({
      VOUCHERS_CUSTOMERS_ALTERID: CUSTOMER_ALTERID,
      hostname,
      workspaceId: mappedWorkspaceId,
      fromDate: customerStartDate,
      toDate: customerToDate,
      companyName: selectedCompany,
      companyGuid: companyNamePrev,
    });

    trialBalanceXmlResponse = trialBalanceData.trialBalanceResponse || '';
    trialBalanceResponses.push(trialBalanceXmlResponse);

    console.log('trialBalanceResponses:', trialBalanceResponses);

    const validDataMaps: Record<string, boolean> = {};

    if (hasLedger(trialBalanceXmlResponse)) {
      validDataMaps['trialBalance'] = true;
    }

    if (
      trialBalanceResponses.length !== 0 &&
      Object.keys(validDataMaps).length > 0
    ) {
      let combinedXmlData = `<ENVELOPE><BODY>`;

      trialBalanceResponses.forEach((response: string) => {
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
      console.log('combinedXmlData for Trial Balance:', combinedXmlData);

      return {
        combinedXmlDataTrialBalance: combinedXmlData,
        validDataMaps,
        trialBalanceResponse: trialBalanceXmlResponse,
      };
    }

    return {
      combinedXmlDataTrialBalance: null,
      validDataMaps: null,
      trialBalanceResponse: trialBalanceXmlResponse,
    };
  }

  return {
    combinedXmlDataTrialBalance: null,
    validDataMaps: null,
    trialBalanceResponse: trialBalanceXmlResponse,
  };
};

const getTallyFinancialYearRange = async (
  config: any,
  type:
    | 'VOUCHER'
    | 'PRODUCT'
    | 'CUSTOMER'
    | 'VOUCHERCUSTOMERS'
    | 'VOUCHERPRODUCTS',
  companyName?: string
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

  // Get startDate from companies array if companyName is provided
  let companyStartDate: string | undefined;
  if (companyName) {
    const companies = Array.isArray(preferences?.settings?.companies)
      ? preferences.settings.companies
      : [];
    const company = companies.find((comp: any) => comp?.name === companyName);
    companyStartDate = company?.startDate;
  }

  // Use company's startDate if available, otherwise fall back to settings startDate
  startDate = companyStartDate
    ? parseDate(companyStartDate)
    : preferences?.settings?.startDate
      ? parseDate(preferences?.settings?.startDate)
      : today.getMonth() < 3
        ? new Date(currentYear - 1, 3, 1)
        : new Date(currentYear, 3, 1);

  const formatDate = (d: Date) =>
    `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(
      d.getDate()
    ).padStart(2, '0')}`;

  return { fromDate: formatDate(startDate), toDate: formatDate(today) };
};
