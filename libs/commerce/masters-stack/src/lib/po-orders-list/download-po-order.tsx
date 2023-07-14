import { getToken, store } from '@zonofi/seller-rtk-store';
import { getConfigValue } from '@zonofi/shared';

export const downloadPOorder = async ({
  workspaceId,
  poFileId,
}: {
  workspaceId: string;
  poFileId: string;
}) => {
  const accessToken = getToken(store.getState());
  const baseUrl = getConfigValue('API_ENDPOINT');
  
  fetch(
    `${baseUrl}poFile/download/${workspaceId}?pofileId=${poFileId}`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'text/csv',
        Authorization: `Bearer ${accessToken}`,
      },
    }
  )
    .then((response) => {
      if (!response.ok) {
        throw new Error('Api failed');
      }
      return response.text();
    })
    .then((response) => {
      const blob = new Blob([response], {
        type: '',
      });
      const filename = `${poFileId}.csv`;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
    })
    .catch((err) => console.log(err));
};
