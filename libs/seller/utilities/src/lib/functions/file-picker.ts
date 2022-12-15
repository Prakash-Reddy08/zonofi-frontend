import _ from 'lodash';
import { v4 as uuidv4 } from 'uuid';
//TO-DO
                //@ts-ignore
import { convertCsvToJson } from '../assits';
//TO-DO
                //@ts-ignore
import { FinalDataFile, FinalDataFileEx } from '../types';

export const filePickerWeb = () => {
  return {
    getJSONDocumentAsync,
    getDocumentAsync,
    getCSVDocumentAsync,
  };
};

const getJSONDocumentAsync = async ({ type = '*/*', multiple = false }) => {
  const input = document.createElement('input');
  input.style.display = 'none';
  input.setAttribute('type', 'file');
  input.setAttribute('accept', type);
  input.setAttribute('id', uuidv4());
  if (multiple) {
    input.setAttribute('multiple', 'multiple');
  }

  document.body.appendChild(input);

  return new Promise((resolve, reject) => {
    input.addEventListener('change', () => {
      const finalData: FinalDataFileEx[] = [];
      if (input.files) {
        const files = input.files || [];
        if (files.length) {
          for (let index = 0; index < files.length; index++) {
            //instantiate a FileReader for each file to read
            // eslint-disable-next-line no-undef
            const reader = new FileReader();
            reader.onload = function () {
              const result = reader.result;
              finalData[index] = {
                //TO-DO
                //@ts-ignore
                data: isJSON(result) ? JSON.parse(result) : null,
                //TO-DO
                //@ts-ignore
                name: input.files[index].name,
              };
              if (index === files.length - 1) {
                resolve({
                  type: 'success',
                  output: finalData,
                });
              }
            };
            reader.readAsText(files[index]);
          }
        }
      } else {
        resolve({ type: 'fail' });
      }

      document.body.removeChild(input);
    });

    // eslint-disable-next-line no-undef
    const event = new MouseEvent('click');
    input.dispatchEvent(event);
  });
};
const getDocumentAsync = async ({ type = '*/*', multiple = false }) => {
  const input = document.createElement('input');
  input.style.display = 'none';
  input.setAttribute('type', 'file');
  input.setAttribute('accept', type);
  input.setAttribute('id', uuidv4());
  if (multiple) {
    input.setAttribute('multiple', 'multiple');
  }
  document.body.appendChild(input);
  return new Promise<{ type: string; output?: FinalDataFile[] }>(
    (resolve, reject) => {
      input.addEventListener('change', () => {
        const finalData: FinalDataFile[] = [];
        if (input.files) {
          const files = input.files || [];
          for (let index = 0; index < files.length; index++) {
            // eslint-disable-next-line no-undef
            const reader = new FileReader();
            reader.onerror = () => {
              reject(
                new Error(
                  'Failed to read the selected media because the operation failed.'
                )
              );
            };
            reader.onload = function ({ target }) {
              //TO-DO
                //@ts-ignore
              const uri = target.result;
              const targetFile = files[index];
              finalData[index] = {
                uri,
                name: targetFile.name,
                file: targetFile,
                lastModified: targetFile.lastModified,
                size: targetFile.size,
              };
              if (index === files.length - 1) {
                resolve({
                  type: 'success',
                  output: finalData,
                });
              }
            };
            reader.readAsDataURL(files[index]);
          }
        } else {
          resolve({ type: 'cancel' });
        }

        document.body.removeChild(input);
      });
      // eslint-disable-next-line no-undef
      const event = new MouseEvent('click');
      input.dispatchEvent(event);
    }
  );
};

const getCSVDocumentAsync = async ({
  type = '*/*',
  multiple = false,
  convertHeaderToCamelCase = false,
  //TO-DO
                //@ts-ignore
  mapper,
}) => {
  const input = document.createElement('input');
  input.style.display = 'none';
  input.setAttribute('type', 'file');
  input.setAttribute('accept', type);
  input.setAttribute('id', uuidv4());
  if (multiple) {
    input.setAttribute('multiple', 'multiple');
  }

  document.body.appendChild(input);

  return new Promise((resolve, reject) => {
    input.addEventListener('change', () => {
      const finalData: FinalDataFileEx[] = [];
      if (
        input.files &&
        Array.from(input.files || []).every((f) => f.type === type)
      ) {
        const files = input.files || [];
        if (files.length) {
          for (let index = 0; index < files.length; index++) {
            //instantiate a FileReader for each file to read
            // eslint-disable-next-line no-undef
            const reader = new FileReader();
            reader.onload = async function () {
              let data = reader.result;
              if (convertHeaderToCamelCase) {
                //TO-DO
                //@ts-ignore
                data = convertHeadersToCamelCase(data, mapper);
              }
              const result = await convertCsvToJson(data);
              finalData[index] = {
                //TO-DO
                //@ts-ignore
                data: result ? result : null,
                //TO-DO
                //@ts-ignore
                name: input.files[index].name,
              };
              if (index === files.length - 1) {
                resolve({
                  type: 'success',
                  output: finalData,
                });
              }
            };
            reader.readAsText(files[index]);
          }
        }
      } else {
        resolve({ type: 'fail' });
      }

      document.body.removeChild(input);
    });

    // eslint-disable-next-line no-undef
    const event = new MouseEvent('click');
    input.dispatchEvent(event);
  });
};

const isJSON = (text: string) => {
  try {
    JSON.parse(text);
    return true;
  } catch (error) {
    return false;
  }
};

const convertHeadersToCamelCase = (data: string, mapper: any) => {
  const mainHeaders = data?.split('\n')[0];
  const headers = mainHeaders.split(',');
  let newHeaders = '';
  for (let hIndex = 0; hIndex < headers.length; hIndex++) {
    const headerMapper = mapper?.find((m: { key: string; }) => m.key === headers[hIndex])?.value;
    const element = headerMapper ?? _.camelCase(headers[hIndex]);
    newHeaders += `${element}${hIndex === headers.length - 1 ? '' : ','}`;
  }
  return data?.replace(mainHeaders, newHeaders);
};
