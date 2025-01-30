import { getConfigValue } from '@zonofi/common';
import { getToken, store } from '@zonofi/seller-rtk-store';

export const downloadOrder = async ({
  workspaceId,
  orderId,
  fileName = 'orderDownload',
  customerId,
  type,
  downloadtype,
}: {
  workspaceId: string;
  orderId: string;
  fileName?: string;
  customerId: string;
  type?: string;
  downloadtype: string; // Accepts 'csv' or 'pdf'
}) => {
  const accessToken = getToken(store.getState());
  const baseUrl = getConfigValue('API_ENDPOINT');
  const textCondition = type === 'bill' ? 'Receipt' : 'Details';
  const updateFileName = `${fileName}-${textCondition}`;

  // Determine file type and related settings based on `downloadtype`
  const isCsv = downloadtype === 'CSV';
  const isXlsx = downloadtype === 'XLSX';
  const contentType = isCsv
    ? 'text/csv'
    : isXlsx
    ? 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    : 'application/pdf';
  const fileExtension = isCsv ? '.csv' : isXlsx ? '.xlsx' : '.pdf';

  console.log(contentType, fileExtension, 'return the sdfsdfdsfdsf');

  // Fetch the file
  fetch(
    `${baseUrl}order/download/${workspaceId}?orderId=${orderId}&downloadContentType=${downloadtype}&customerId=${customerId}&type=${type}`,
    {
      method: 'GET',
      headers: {
        'Content-Type': contentType, // Dynamically set content type
        Authorization: `Bearer ${accessToken}`,
      },
    }
  )
    .then((response) => {
      if (!response.ok) {
        throw new Error('API request failed');
      }
      return response.arrayBuffer(); // Retrieve file content as ArrayBuffer
    })
    .then((arrayBuffer) => {
      const blob = new Blob([arrayBuffer], { type: contentType }); // Use the determined content type
      const filename = `${updateFileName}${fileExtension}`; // Use the determined file extension
      const url = URL.createObjectURL(blob);

      // Create and trigger the download link
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();

      // Cleanup the blob URL
      URL.revokeObjectURL(url);
    })
    .catch((err) => {
      console.error('Error downloading the file:', err);
    });
};
