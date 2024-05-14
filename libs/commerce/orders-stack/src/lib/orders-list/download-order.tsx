import { getPrincipalWorkspaceDetails, getToken, store, useAppSelector } from '@zonofi/seller-rtk-store';
import { getConfigValue } from '@zonofi/shared';

export const downloadOrder = async ({
  workspaceId,
  orderId,
  fileName,
  customerId
}: {
  workspaceId: string;
  orderId: string;
  fileName: string;
  customerId: string
}) => {
  const accessToken = getToken(store.getState());
  const baseUrl = getConfigValue('API_ENDPOINT');;
  
  fetch(
    `${baseUrl}order/download/${workspaceId}?orderId=${orderId}&downloadContentType=CSV&customerId=${customerId}`,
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
      const filename = `${fileName}.csv`;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
    })
    .catch((err) => console.log(err));
};
