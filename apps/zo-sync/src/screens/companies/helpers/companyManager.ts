import { updatePreferences, dispatch } from '@zonofi/sync-store';

export interface Company {
  id: string;
  name: string;
  guid: string;
  status: 'Active' | 'Connected' | 'Inactive' | 'Disconnected';
  isSelected?: boolean;
  isRemoved?: boolean;
  isDisconnected?: boolean;
  isCurrent?: boolean;
  hasSyncedOnce?: boolean;
  totalBatches?: number;
  uploadedBatches?: number;
  companyCode?: string;
  workSpaceId?: string;
  spaceName?: string;
  companyType?: 'CUSTOM';
  folderPath?: string | boolean;
  salesFolderPath?: string | boolean;
  invoicedFolderPathCustom?: string | boolean;
  isInvoicedDocumentCustom?: boolean;
  isSyncCustomer?: boolean;
  isSyncProducts?: boolean;
  isSyncPriceList?: boolean;
  isSyncInvoices?: boolean;
  isSyncLedger?: boolean;
  isSyncCfa?: boolean;
  isSyncDivisions?: boolean;
  isSyncTrialBalance?: boolean;
  isSyncOrderInbound?: boolean;
  isSyncDispatchInbound?: boolean;
  logRotation?: number;
  startDate?: string;
  isCustomerMaster?: boolean;
  isVoucherCustomerMaster?: boolean;
  isProductMaster?: boolean;
  isVoucherProductMaster?: boolean;
  isSalesOrder?: boolean;
  isInvoicedDocuments?: boolean;
  excludedProductCategories?: string;
  taxMapping?: any;
  isSyncVoucher?: boolean;
  invoicedFolderPath?: string;
  alterIds?: {
    mapping?: {
      temp_customer_alterid?: string | number | null;
      customer_alterid?: string | number | null;
      temp_vouchers_alterid?: string | number | null;
      voucher_alterid?: string | number | null;
      temp_product_alterid?: string | number | null;
      product_alterid?: string | number | null;
      temp_voucher_customers_alterid?: string | number | null;
      voucher_customer_alterid?: string | number | null;
      temp_voucher_products_alterid?: string | number | null;
      voucher_product_alterid?: string | number | null;
    };
  };
}

interface TallyCompany {
  name: string;
  guid: string;
}

export const processCompanies = async (
  fetchedCompanies: Company[],
  fetchedActiveCompanies: Company[],
  existingCompanies: Company[],
  pref: any
) => {
  const removedCompanies = Array.isArray(pref?.settings?.companies)
    ? pref.settings.companies.filter((company: any) => company?.isRemoved)
    : [];
  const removedCompaniesSet = new Set(
    removedCompanies.map(
      (removed: { guid: string; name: string }) =>
        `${removed.name}-${removed.guid}`
    )
  );

  // Get all companies from Tally API response
  const tallyCompanies = new Set([
    ...fetchedCompanies.map((company) => `${company.name}-${company.guid}`),
    ...fetchedActiveCompanies.map(
      (company) => `${company.name}-${company.guid}`
    ),
  ]);

  // Combine new companies from Tally API
  const newCompanies = [...fetchedCompanies, ...fetchedActiveCompanies];

  // Create a map of existing companies using composite key (name-guid) to preserve all companies
  const existingCompaniesMap = new Map(
    existingCompanies.map((company) => [
      `${company.name}-${company.guid}`,
      company,
    ])
  );

  // Add new companies to the map, preserving existing ones
  newCompanies.forEach((company) => {
    const companyIdentifier = `${company.name}-${company.guid}`;
    if (!existingCompaniesMap.has(companyIdentifier)) {
      existingCompaniesMap.set(companyIdentifier, company);
    }
  });

  // Update all companies with isDisconnected flag
  // If company exists in Tally API, set isDisconnected to false
  // If company doesn't exist in Tally API (and is not removed), set isDisconnected to true
  const allCompanies = Array.from(existingCompaniesMap.values()).map(
    (company) => {
      const companyIdentifier = `${company.name}-${company.guid}`;
      const isInTally = tallyCompanies.has(companyIdentifier);
      const isRemoved = removedCompaniesSet.has(companyIdentifier);
      const hasSyncedOnce = company?.hasSyncedOnce === true;

      let status: 'Active' | 'Connected' | 'Inactive' | 'Disconnected';
      if (isRemoved) {
        status = 'Disconnected';
      } else if (!isInTally) {
        status = 'Disconnected';
      } else if (hasSyncedOnce) {
        status = 'Connected';
      } else {
        status = company.status || 'Inactive';
      }

      return {
        ...company,
        isDisconnected: !isRemoved && !isInTally,
        status,
      };
    }
  );

  // Update preferences with combined companies data
  // @ts-ignore
  await window.electron?.setPreferences({
    ...pref,
    settings: {
      ...pref?.settings,
      isTallyConnected: true,
      companyNames: allCompanies.map((company) => company.name),
      companies: allCompanies,
    },
  });

  dispatch(
    updatePreferences({
      ...pref?.settings,
      isTallyConnected: true,
      companyNames: allCompanies.map((company) => company.name),
      companies: allCompanies,
    })
  );

  // Create a map of companies using composite key to ensure uniqueness while preserving all companies
  const companiesMap = new Map<string, Company>();

  // Get existing company data to preserve hasSyncedOnce flag
  const getExistingCompany = (name: string, guid: string) => {
    return allCompanies.find((c: any) => c?.name === name && c?.guid === guid);
  };

  // Add active companies
  fetchedActiveCompanies.forEach((company) => {
    if (company.guid) {
      const companyIdentifier = `${company.name}-${company.guid}`;
      const existingCompany = getExistingCompany(company.name, company.guid);
      const hasSyncedOnce = existingCompany?.hasSyncedOnce === true;

      companiesMap.set(companyIdentifier, {
        ...company,
        ...existingCompany,
        status: hasSyncedOnce ? 'Connected' : 'Active',
        isDisconnected: false,
      });
    }
  });

  // Add inactive companies
  fetchedCompanies.forEach((company) => {
    if (company.guid) {
      const companyIdentifier = `${company.name}-${company.guid}`;
      if (!companiesMap.has(companyIdentifier)) {
        const existingCompany = getExistingCompany(company.name, company.guid);
        const hasSyncedOnce = existingCompany?.hasSyncedOnce === true;

        companiesMap.set(companyIdentifier, {
          ...company,
          ...existingCompany, // Preserve existing properties like hasSyncedOnce
          status: hasSyncedOnce ? 'Connected' : 'Inactive',
          isDisconnected: false,
        });
      }
    }
  });

  // Add disconnected companies from allCompanies (already have isDisconnected flag set)
  allCompanies.forEach((company) => {
    if (company.guid && company.isDisconnected) {
      const companyIdentifier = `${company.name}-${company.guid}`;
      // Double check it's not in closed companies
      if (
        !companiesMap.has(companyIdentifier) &&
        !removedCompaniesSet.has(companyIdentifier)
      ) {
        companiesMap.set(companyIdentifier, company);
      }
    }
  });

  // Filter out any removed companies from the final result
  const finalCompanies = Array.from(companiesMap.values()).filter(
    (company) => !removedCompaniesSet.has(`${company.name}-${company.guid}`)
  );

  return finalCompanies;
};

export const parseTallyCompanies = (
  companies: NodeListOf<Element>,
  isActive = false
): Company[] => {
  return Array.from(companies).map((company) => {
    const nameElement = company.querySelector('NAME');
    const guidElement = company.querySelector('GUID');
    return {
      id:
        guidElement?.innerHTML ||
        `${isActive ? 'active' : 'inactive'}-${nameElement?.textContent}`,
      name: nameElement?.textContent || 'Unknown Company',
      guid: guidElement?.innerHTML || '',
      status: isActive ? 'Active' : 'Inactive',
    };
  });
};
