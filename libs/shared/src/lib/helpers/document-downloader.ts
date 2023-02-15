//@ts-nocheck
//TO-DO
import axios from 'axios';
// import * as FileSaver from 'file-saver';

export const documentDownloaderWeb = () => {
  return null;
};

// const downloadJSON = (data: any, fileName: string) => {
//   // eslint-disable-next-line no-undef
//   const fileToSave = new Blob([JSON.stringify(data)], {
//     type: 'application/json',
//     name: fileName,
//   });

//   // Save the file
//   FileSaver.saveAs(fileToSave, fileName);
// };

// const downloadExcel = (data: BlobPart, fileName: any) => {
//   // Create a blob of the data
//   // eslint-disable-next-line no-undef
//   const fileToSave = new Blob([data], {
//     type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
//     name: fileName,
//   });
//   // Save the file
//   FileSaver.saveAs(fileToSave, fileName);
// };

// export const downloadPdf = (data: BlobPart, fileName: any) => {
//   // Create a blob of the data
//   // eslint-disable-next-line no-undef
//   const fileToSave = new Blob([data], {
//     type: 'application/pdf',
//     name: fileName,
//   });
//   // Save the file
//   // FileSaver.saveAs(fileToSave, fileName);
// };

// export const downloadText = (data: BlobPart, fileName: any) => {
//   // Create a blob of the data
//   // eslint-disable-next-line no-undef
//   const fileToSave = new Blob([data], {
//     type: 'text/plain',
//     name: fileName,
//   });

//   // Save the file
//   // FileSaver.saveAs(fileToSave, fileName);
// };

// const downloadFile = async (linkSource: string, fileName: string) => {
//   const response = await axios.get(linkSource, { responseType: 'blob' });
//   const url = window.URL.createObjectURL(
//     new Blob([response.data], { type: 'application/octet-stream' })
//   );
//   const link = document.createElement('a');
//   link.href = url;
//   link.setAttribute('download', fileName); //or any other extension
//   document.body.appendChild(link);
//   link.click();
//   link.parentNode.removeChild(link);
// };
