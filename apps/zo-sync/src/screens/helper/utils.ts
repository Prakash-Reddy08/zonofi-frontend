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

export const callSyncWorkspace = async (
  syncWorkspace: any,
  getCurrentTimestamp: () => string
): Promise<void> => {
  try {
    // @ts-ignore
    const pref = await window.electron?.getPreferences();
    const workspaceId = pref?.userData?.workspaceId;
    const startDate = pref?.settings?.startDate;

    if (workspaceId && startDate) {
      const syncDate = formatSyncDate(startDate);
      // @ts-ignore
      const version = (await window.electron?.getAppVersion?.()) || '0.0.0';
      const lastSyncedAt = getCurrentTimestamp();
      const syncSettings = {
        ...(pref?.settings || {}),
        PRODUCT_ALTERID: pref?.PRODUCT_ALTERID,
        VOUCHERS_PRODUCTS_ALTERID: pref?.VOUCHERS_PRODUCTS_ALTERID,
        CUSTOMER_ALTERID: pref?.CUSTOMER_ALTERID,
        VOUCHERS_ALTERID: pref?.VOUCHERS_ALTERID,
        VOUCHERS_CUSTOMERS_ALTERID: pref?.VOUCHERS_CUSTOMERS_ALTERID,
        TEMP_PRODUCT_ALTERID: pref?.TEMP_PRODUCT_ALTERID,
        TEMP_VOUCHERS_PRODUCTS_ALTERID: pref?.TEMP_VOUCHERS_PRODUCTS_ALTERID,
        TEMP_CUSTOMER_ALTERID: pref?.TEMP_CUSTOMER_ALTERID,
        TEMP_VOUCHERS_ALTERID: pref?.TEMP_VOUCHERS_ALTERID,
        TEMP_VOUCHERS_CUSTOMERS_ALTERID: pref?.TEMP_VOUCHERS_CUSTOMERS_ALTERID,
      };

      await syncWorkspace({
        params: {
          sellerWorkspaceId: workspaceId,
        },
        body: {
          syncDate,
          version,
          lastSyncedAt,
          syncSettings,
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
): { settingsToUpdate: any; alterIdUpdates: any; updatedPreferences: any } => {
  const alterIdFields = [
    'PRODUCT_ALTERID',
    'CUSTOMER_ALTERID',
    'VOUCHERS_ALTERID',
    'VOUCHERS_PRODUCTS_ALTERID',
    'VOUCHERS_CUSTOMERS_ALTERID',
    'TEMP_PRODUCT_ALTERID',
    'TEMP_CUSTOMER_ALTERID',
    'TEMP_VOUCHERS_ALTERID',
    'TEMP_VOUCHERS_PRODUCTS_ALTERID',
    'TEMP_VOUCHERS_CUSTOMERS_ALTERID',
  ];

  const excludedFields = [...alterIdFields, 'userData'];

  const settingsToUpdate: any = {};
  const alterIdUpdates: any = {};

  Object.keys(syncSettings).forEach((key) => {
    if (alterIdFields.includes(key)) {
      alterIdUpdates[key] = syncSettings[key];
    } else if (!excludedFields.includes(key)) {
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
    ...alterIdUpdates,
  };

  return {
    settingsToUpdate,
    alterIdUpdates,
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
