import axios from 'axios';
// import * as FileSaver from 'file-saver';

export const documentDownloaderWeb = () => {
  return {
    downloadJSON,
    downloadExcel,
    downloadFile,
    downloadPdf,
    downloadText,
  };
};

const downloadJSON = (data, fileName: string) => {
  // eslint-disable-next-line no-undef
  const fileToSave = new Blob([JSON.stringify(data)], {
    type: 'application/json',
    //TO-DO
         //@ts-ignore
    name: fileName,
  });

  // Save the file
  //TO-DO
         //@ts-ignore
  FileSaver.saveAs(fileToSave, fileName);
};

const downloadExcel = (data, fileName) => {
  // Create a blob of the data
  // eslint-disable-next-line no-undef
  const fileToSave = new Blob([data], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    //TO-DO
         //@ts-ignore
    name: fileName,
  });
  // Save the file
  //TO-DO
         //@ts-ignore
  FileSaver.saveAs(fileToSave, fileName);
};

export const downloadPdf = (data, fileName) => {
  // Create a blob of the data
  // eslint-disable-next-line no-undef
  const fileToSave = new Blob([data], {
    type: 'application/pdf',
    //TO-DO
         //@ts-ignore
    name: fileName,
  });
  // Save the file
  // FileSaver.saveAs(fileToSave, fileName);
};

export const downloadText = (data, fileName) => {
  // Create a blob of the data
  // eslint-disable-next-line no-undef
  const fileToSave = new Blob([data], {
    type: 'text/plain',
    //TO-DO
         //@ts-ignore
    name: fileName,
  });

  // Save the file
  // FileSaver.saveAs(fileToSave, fileName);
};

const downloadFile = async (linkSource, fileName) => {
  const response = await axios.get(linkSource, { responseType: 'blob' });
  const url = window.URL.createObjectURL(
    new Blob([response.data], { type: 'application/octet-stream' })
  );
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', fileName); //or any other extension
  document.body.appendChild(link);
  link.click();
  //TO-DO
         //@ts-ignore
  link.parentNode.removeChild(link);
};
