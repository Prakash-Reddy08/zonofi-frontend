import axios from 'axios';
// import * as FileSaver from 'file-saver';

export default {
  get name() {
    return 'DocumentDownloader';
  },

  // downloadJSON(data, fileName) {
  //   // Create a blob of the data
  //   // eslint-disable-next-line no-undef
  //   var fileToSave = new Blob([JSON.stringify(data)], {
  //     type: 'application/json',
  //     name: fileName,
  //   });

  //   // Save the file
  //   FileSaver.saveAs(fileToSave, fileName);
  // },

  // downloadExcel(data, fileName) {
  //   // Create a blob of the data
  //   // eslint-disable-next-line no-undef
  //   var fileToSave = new Blob([data], {
  //     type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  //     name: fileName,
  //   });
  //   // Save the file
  //   FileSaver.saveAs(fileToSave, fileName);
  // },

  // downloadPdf(data, fileName) {
  //   // Create a blob of the data
  //   // eslint-disable-next-line no-undef
  //   var fileToSave = new Blob([data], {
  //     type: 'application/pdf',
  //     name: fileName,
  //   });
  //   // Save the file
  //   FileSaver.saveAs(fileToSave, fileName);
  // },

  // downloadText(data, fileName) {
  //   // Create a blob of the data
  //   // eslint-disable-next-line no-undef
  //   var fileToSave = new Blob([data], {
  //     type: 'text/plain',
  //     name: fileName,
  //   });

  //   // Save the file
  //   FileSaver.saveAs(fileToSave, fileName);
  // },

  // async downloadFile(linkSource, fileName) {
  //   // const linkSource = `data:${contentType};base64,${base64Data}`;
  //   // console.log('link src', linkSource);
  //   console.log(linkSource, fileName, 'JLOOE');
  //   // const response = await axios({
  //   //   url: linkSource,
  //   //   method: 'GET',
  //   //   responseType: 'blob',
  //   // });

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
  //   // const downloadLink = document.createElement('a');
  //   // downloadLink.href = linkSource;
  //   // downloadLink.download = fileName;
  //   // downloadLink.click();
  //   // FileSaver.saveAs(linkSource, fileName);
  // },
};
