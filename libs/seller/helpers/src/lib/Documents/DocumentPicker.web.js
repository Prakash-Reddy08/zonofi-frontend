// import uuidv4 from 'uuid/v4';
import { v4 as uuidv4 } from 'uuid';
import { isJSON } from '../validations';
import { convertCsvToJson } from '../csvToJson';
import { camelCase } from 'lodash';

export default {
  get name() {
    return 'DocumentPicker';
  },

  camelCase(str) {
    return str
      .replace(/(?:^\w|[A-Z]|\b\w)/g, function (word, index) {
        return index == 0 ? word.toLowerCase() : word.toUpperCase();
      })
      .replace(/\s+/g, '');
  },

  async getJSONDocumentAsync({ type = '*/*', multiple = false }) {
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
        let finalData = [];
        if (input.files) {
          let files = input.files || [];
          if (files.length) {
            for (let index = 0; index < files.length; index++) {
              //instantiate a FileReader for each file to read
              // eslint-disable-next-line no-undef
              let reader = new FileReader();
              reader.onload = function () {
                var result = reader.result;
                finalData[index] = {
                  data: isJSON(result) ? JSON.parse(result) : null,
                  name: input.files[index].name,
                };
                console.log('file data', result, finalData); //File data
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
  },
  async getDocumentAsync({ type = '*/*', multiple = false }) {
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
        let finalData = [];
        if (input.files) {
          let files = input.files || [];
          for (let index = 0; index < files.length; index++) {
            //instantiate a FileReader for each file to read
            // eslint-disable-next-line no-undef
            let reader = new FileReader();
            reader.onerror = () => {
              reject(
                new Error(
                  'Failed to read the selected media because the operation failed.'
                )
              );
            };
            reader.onload = function ({ target }) {
              const uri = target.result;
              const targetFile = files[index];
              finalData[index] = {
                uri,
                name: targetFile.name,
                file: targetFile,
                lastModified: targetFile.lastModified,
                size: targetFile.size,
              };

              console.log('file data', target, finalData); //File data
              if (index === files.length - 1) {
                resolve({
                  type: 'success',
                  output: finalData,
                });
              }
            };
            reader.readAsDataURL(files[index]);
          }

          // const targetFile = input.files[0];
          // const reader = new FileReader();
          // reader.onerror = () => {
          //   reject(
          //     new Error(
          //       `Failed to read the selected media because the operation failed.`,
          //     ),
          //   );
          // };
          // reader.onload = ({target}) => {
          //   const uri = target.result;
          //   resolve({
          //     type: 'success',
          //     uri,
          //     name: targetFile.name,
          //     file: targetFile,
          //     lastModified: targetFile.lastModified,
          //     size: targetFile.size,
          //     output: input.files,
          //   });
          // };
          // // Read in the image file as a binary string.
          // reader.readAsDataURL(targetFile);
        } else {
          resolve({ type: 'cancel' });
        }

        document.body.removeChild(input);
      });
      // eslint-disable-next-line no-undef
      const event = new MouseEvent('click');
      input.dispatchEvent(event);
    });
  },

  async getCSVDocumentAsync({
    type = '*/*',
    multiple = false,
    convertHeaderToCamelCase = false,
    mapper,
  }) {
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
        let finalData = [];
        if (
          input.files &&
          Array.from(input.files || []).every((f) => f.type === type)
        ) {
          let files = input.files || [];
          if (files.length) {
            for (let index = 0; index < files.length; index++) {
              //instantiate a FileReader for each file to read
              // eslint-disable-next-line no-undef
              let reader = new FileReader();
              reader.onload = async function () {
                var data = reader.result;
                if (convertHeaderToCamelCase) {
                  var mainHeaders = data.split('\n')[0];
                  var headers = mainHeaders.split(',');
                  var newHeaders = '';
                  for (let hIndex = 0; hIndex < headers.length; hIndex++) {
                    const headerMapper = mapper?.find(
                      (m) => m.key === headers[hIndex]
                    )?.value;
                    const element = headerMapper ?? camelCase(headers[hIndex]);
                    newHeaders += `${element}${
                      hIndex === headers.length - 1 ? '' : ','
                    }`;
                  }
                  console.log('newHeaders', newHeaders);
                  data = data.replace(mainHeaders, newHeaders);
                }
                var result = await convertCsvToJson(data);
                finalData[index] = {
                  data: result ? result : null,
                  name: input.files[index].name,
                };
                console.log('file data', result, finalData); //File data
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
  },
};
