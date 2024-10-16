import { getConfigValue } from '@zonofi/common';
import { getToken, store } from '@zonofi/seller-rtk-store';

export const downloadOrder = async ({
  workspaceId,
  orderId,
  fileName = 'orderDownload',
  customerId,
  type,
}: {
  workspaceId: string;
  orderId: string;
  fileName?: string;
  customerId: string;
  type?: string;
}) => {
  const accessToken = getToken(store.getState());
  const baseUrl = getConfigValue('API_ENDPOINT');
  const textCondition=type==="bill"?'Receipt':'Details'
  const updateFileName=`${fileName}-${textCondition}`

  fetch(
    `${baseUrl}order/download/${workspaceId}?orderId=${orderId}&downloadContentType=PDF&customerId=${customerId}&type=${type}`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/pdf',
        Authorization: `Bearer ${accessToken}`,
      },
    }
  )
    .then((response) => {
      if (!response.ok) {
        throw new Error('Api failed');
      }
      return response.arrayBuffer();
    })
    .then((arrayBuffer) => {
      const blob = new Blob([arrayBuffer], { type: 'application/pdf' });
      const filename = `${updateFileName}.pdf`;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
    })
    .catch((err) => console.log(err));
};
