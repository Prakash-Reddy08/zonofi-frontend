export const convertToString = (value: any): string => {
  if (value === null || value === undefined) {
    return '';
  }
  if (typeof value === 'string') {
    return value;
  }
  if (typeof value === 'number' || typeof value === 'boolean') {
    return String(value);
  }
  if (Array.isArray(value)) {
    return JSON.stringify(value);
  }
  if (typeof value === 'object') {
    return JSON.stringify(value);
  }
  return String(value);
};

export const formatSyncDate = (date: string): string => {
  return date.replace(
    /(\d{4})(\d{2})(\d{2})/,
    (_, y, m, d) => `${y}-${m}-${d}`
  );
};

export const getAllWorkspaceIdsFromCompanies = (preferences: any): string[] => {
  const companies = Array.isArray(preferences?.settings?.companies)
    ? preferences.settings.companies
    : [];
  return Array.from(
    new Set(
      companies
        .map((company: any) => company?.workSpaceId || company?.workspaceId)
        .filter((id: string | undefined): id is string => !!id)
    )
  );
};

export const callSyncWorkspace = async (
  syncWorkspace: any,
  getCurrentTimestamp: () => string
): Promise<void> => {
  try {
    // @ts-ignore
    const pref = await window.electron?.getPreferences();

    // Get current company from companies array
    const companies = Array.isArray(pref?.settings?.companies)
      ? pref.settings.companies
      : [];
    const currentCompany = companies.find(
      (company: any) => company?.isCurrent === true
    );

    const workspaceId = currentCompany?.workSpaceId;
    const startDate = currentCompany?.startDate;

    if (workspaceId && startDate) {
      const syncDate = formatSyncDate(startDate);
      // @ts-ignore
      const version = (await window.electron?.getAppVersion?.()) || '0.0.0';
      const lastSyncedAt = getCurrentTimestamp();
      const syncSettings = {
        ...(pref?.settings || {}),
      };
      console.log('syncSettings', syncSettings);

      await syncWorkspace({
        body: {
          syncDate,
          version,
          lastSyncedAt,
          settings: syncSettings,
        },
      }).unwrap();

      console.log('Workspace synced with syncDate:', syncDate);
    }
  } catch (error) {
    console.error('Error calling syncWorkspace:', error);
  }
};

export const processSyncSettingsAndUpdatePreferences = (
  syncSettings: any,
  preferences: any
): { settingsToUpdate: any; updatedPreferences: any } => {
  const excludedFields = ['userData'];

  const settingsToUpdate: any = {};

  Object.keys(syncSettings).forEach((key) => {
    if (!excludedFields.includes(key)) {
      settingsToUpdate[key] = syncSettings[key];
    }
  });

  const updatedPreferences = {
    ...preferences,
    userData: preferences?.userData,
    settings: {
      ...preferences?.settings,
      ...settingsToUpdate,
    },
  };

  return {
    settingsToUpdate,
    updatedPreferences,
  };
};

export const saveTaxMappingToPreferences = async (taxMapping: any) => {
  try {
    // @ts-ignore
    const pref = await window.electron?.getPreferences();
    // @ts-ignore
    await window.electron?.setPreferences({
      ...pref,
      settings: {
        ...(pref?.settings || {}),
        taxMapping: taxMapping,
      },
    });
    console.log('taxMapping saved to preferences:', taxMapping);
    console.log('pref', pref?.settings);
  } catch (error) {
    console.error('Error saving tax_mapping to preferences:', error);
  }
};

export const getMappedWorkspaceId = async (
  companyName: string,
  defaultWorkspaceId: string
): Promise<string> => {
  try {
    // @ts-ignore
    const preferences = await window.electron?.getPreferences();

    const companies = Array.isArray(preferences?.settings?.companies)
      ? preferences.settings.companies
      : [];
    const matchedCompany = companies.find(
      (company: { name?: string }) => company?.name === companyName
    );

    return matchedCompany?.workSpaceId || defaultWorkspaceId;
  } catch (error) {
    console.error('Error getting mapped workspaceId:', error);
    return defaultWorkspaceId;
  }
};

export const getMappedCompanyCode = async (
  companyName: string,
  defaultCompanyCode = ''
): Promise<string> => {
  try {
    // @ts-ignore
    const preferences = await window.electron?.getPreferences();

    const companies = Array.isArray(preferences?.settings?.companies)
      ? preferences.settings.companies
      : [];
    const matchedCompany = companies.find(
      (company: { name?: string }) => company?.name === companyName
    );

    return matchedCompany?.companyCode || defaultCompanyCode;
  } catch (error) {
    console.error('Error getting mapped company code:', error);
    return defaultCompanyCode;
  }
};
