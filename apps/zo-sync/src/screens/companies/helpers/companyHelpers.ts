export const updateCompaniesInPreferences = async (
  updatedCompanies: any[],
  currentPref: any
) => {
  const currentCompanyNames = currentPref?.settings?.companyNames || [];
  const newCompanyNames = updatedCompanies.map((company) => company.name);

  // Store all company names in preferences
  const combinedCompanyNames = [
    ...new Set([...currentCompanyNames, ...newCompanyNames]),
  ];

  // Update preferences with new companies
  if (combinedCompanyNames.length > currentCompanyNames.length) {
    // @ts-ignore
    await window.electron?.setPreferences({
      ...currentPref,
      settings: {
        ...currentPref?.settings,
        companyNames: combinedCompanyNames,
      },
    });
  }

  // Add companies from preferences that are not in current list
  const disconnectedCompanies = currentCompanyNames
    .filter(
      (name) => typeof name === 'string' && !newCompanyNames.includes(name)
    )
    .map((name) => ({
      id: `disconnected-${name}`,
      name: name,
      guid: '',
      status: 'Disconnected',
    }));

  return [...updatedCompanies, ...disconnectedCompanies];
};
