export function extractIdsFromUrl(url: string) {
  let queryString = url.split('?')[1];
  if (!queryString) {
    return null;
  }

  let queryParams = {};
  queryString.split('&').forEach((param) => {
    let [key, value] = param.split('=');
    queryParams[key] = decodeURIComponent(value);
  });

  let channelId = queryParams['channelId'];
  let principalWorkspaceId = queryParams['principalWorkspaceId'];

  return {
    channelId: channelId,
    principalWorkspaceId: principalWorkspaceId,
  };
}
