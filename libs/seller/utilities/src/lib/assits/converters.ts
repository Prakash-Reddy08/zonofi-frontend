import csv from 'csvtojson';

export const convertCsvToJson = async (csvFileString: string) => {
  const jsonArray = await csv().fromString(csvFileString);
  return jsonArray.filter((dObject) =>
    Object.values(dObject).some(
      (d) => d !== undefined && d !== null && d !== ''
    )
  );
};

export const convertBytesToSize = (bytes: number) => {
  let size = '';
  if (bytes < 1024) {
    size = bytes + ' Bytes';
  } else if (bytes < 1048576) {
    size = (bytes / 1024).toFixed(3) + ' KB';
  } else if (bytes < 1073741824) {
    size = (bytes / 1048576).toFixed(2) + ' MB';
  } else {
    size = (bytes / 1073741824).toFixed(3) + ' GB';
  }
  return size;
};
