import { updatePreferences, dispatch } from '@zonofi/sync-store';

export interface Company {
  id: string;
  name: string;
  guid: string;
  status: 'Active' | 'Connected' | 'Inactive' | 'Disconnected';
}

interface TallyCompany {
  name: string;
  guid: string;
}

export const processCompanies = async (
  fetchedCompanies: Company[],
  fetchedActiveCompanies: Company[],
  existingCompanies: Company[],
  previousCompanyName: string,
  activeCompanyName: string,
  activeCompanyGUID: string,
  pref: any
) => {
  // Get all companies from Tally API response
  const tallyCompanies = new Set([
    ...fetchedCompanies.map((company) => `${company.name}-${company.guid}`),
    ...fetchedActiveCompanies.map(
      (company) => `${company.name}-${company.guid}`
    ),
  ]);

  // Find companies that exist in preferences but not in Tally API
  const disconnectedCompanies = existingCompanies
    .filter((company) => !tallyCompanies.has(`${company.name}-${company.guid}`))
    .map((company) => ({
      ...company,
      id: company.guid || `disconnected-${company.name}`,
      status: 'Disconnected' as const,
    }));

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

  const allCompanies = Array.from(existingCompaniesMap.values());

  // Update preferences with combined companies data
  // @ts-ignore
  await window.electron?.setPreferences({
    ...pref,
    settings: {
      ...pref?.settings,
      isTallyConnected: true,
      companyName: activeCompanyName,
      companyGuid: activeCompanyGUID,
      companyNames: allCompanies.map((company) => company.name),
      companies: allCompanies,
      disconnectedCompanies: disconnectedCompanies,
    },
  });

  dispatch(
    updatePreferences({
      ...pref?.settings,
      isTallyConnected: true,
      companyName: activeCompanyName,
      companyGuid: activeCompanyGUID,
      companyNames: allCompanies.map((company) => company.name),
      companies: allCompanies,
      disconnectedCompanies: disconnectedCompanies,
    })
  );

  // Create a map of companies using composite key to ensure uniqueness while preserving all companies
  const companiesMap = new Map<string, Company>();

  // Add active companies
  fetchedActiveCompanies.forEach((company) => {
    if (company.guid) {
      const companyIdentifier = `${company.name}-${company.guid}`;
      companiesMap.set(companyIdentifier, {
        ...company,
        status: company.name === previousCompanyName ? 'Connected' : 'Active',
      });
    }
  });

  // Add inactive companies
  fetchedCompanies.forEach((company) => {
    if (company.guid) {
      const companyIdentifier = `${company.name}-${company.guid}`;
      if (!companiesMap.has(companyIdentifier)) {
        companiesMap.set(companyIdentifier, {
          ...company,
          status:
            company.name === previousCompanyName ? 'Connected' : 'Inactive',
        });
      }
    }
  });

  // Add disconnected companies
  disconnectedCompanies.forEach((company) => {
    if (company.guid) {
      const companyIdentifier = `${company.name}-${company.guid}`;
      if (!companiesMap.has(companyIdentifier)) {
        companiesMap.set(companyIdentifier, company);
      }
    }
  });

  return Array.from(companiesMap.values());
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
