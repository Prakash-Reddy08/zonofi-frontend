import {
  DownloadReturnOrderBody,
  getToken,
  store,
} from '@zonofi/seller-rtk-store';
import { getConfigValue } from '@zonofi/shared';

export const downloadReturnOrder = async ({
  workspaceId,
  returnOrderId,
  customerId,
  fileName,
}: {
  workspaceId: string;
  returnOrderId: string;
  customerId: string;
  fileName: string;
}) => {
  const accessToken = getToken(store.getState());
  const baseUrl = getConfigValue('API_ENDPOINT');
  const body: DownloadReturnOrderBody = {
    returnOrderId,
    customerId,
    includeProduct: true,
    includeInvoice: true,
    downloadContentType: 'csv',
    includeComments: true,
    sortDirection: 'DESC',
  };

  fetch(
    `${baseUrl}hub/claims/return-orders/download/${workspaceId}?sellerWorkspaceId=${workspaceId}`,
    {
      method: 'post',
      body: JSON.stringify(body),
      headers: {
        'Content-Type': 'application/json',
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
