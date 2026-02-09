// Helper function to get mapped workspaceId for a company
export const getMappedWorkspaceId = async (
  companyName: string,
  defaultWorkspaceId: string
): Promise<string> => {
  try {
    // @ts-ignore
    const preferences = await window.electron?.getPreferences();
    const selectedCompanies =
      (preferences?.settings?.selectedCompanies as
        | Record<string, string>
        | Record<string, { spaceName: string; workSpaceId: string }>) || {};

    const companyMapping = selectedCompanies[companyName];

    if (
      companyMapping &&
      typeof companyMapping === 'object' &&
      'workSpaceId' in companyMapping
    ) {
      return companyMapping.workSpaceId || defaultWorkspaceId;
    }

    return defaultWorkspaceId;
  } catch (error) {
    console.error('Error getting mapped workspaceId:', error);
    return defaultWorkspaceId;
  }
};
