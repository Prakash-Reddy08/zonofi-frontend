export function extractIdsFromUrl(url: string) {
  const queryString = url.split('?')[1];
  if (!queryString) {
    return null;
  }

  const queryParams: Record<string, string> = {};
  queryString.split('&').forEach((param) => {
    const [key, value] = param.split('=');
    queryParams[key] = decodeURIComponent(value);
  });

  const channelId = queryParams['channelId'];
  const principalWorkspaceId = queryParams['principalWorkspaceId'];

  return {
    channelId: channelId,
    principalWorkspaceId: principalWorkspaceId,
  };
}
