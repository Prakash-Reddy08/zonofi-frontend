interface Company {
  id: string;
  name: string;
  guid: string;
  status: 'Active' | 'Connected' | 'Inactive' | 'Disconnected';
}

export const updateCompaniesInPreferences = async (
  updatedCompanies: Company[],
  preferences: any
) => {
  // Get existing company names from preferences
  const existingCompanyNames = Array.isArray(
    preferences?.settings?.companyNames
  )
    ? preferences?.settings?.companyNames.filter(
        (name: any) => typeof name === 'string'
      )
    : [];

  // Get new company names from updated companies
  const newCompanyNames = updatedCompanies.map((company) => company.name);

  // Combine existing and new company names, removing duplicates
  const allCompanyNames = [
    ...new Set([...existingCompanyNames, ...newCompanyNames]),
  ];

  // Update preferences with combined company names
  // @ts-ignore
  await window.electron?.setPreferences({
    ...preferences,
    settings: {
      ...preferences?.settings,
      companyNames: allCompanyNames,
    },
  });

  return updatedCompanies;
};
