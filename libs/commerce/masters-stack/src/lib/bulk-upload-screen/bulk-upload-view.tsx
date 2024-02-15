import { PNGS } from '@zonofi/commerce-design-system';
import React, { useContext, useEffect, useState } from 'react';
import {
  AlertMessage,
  Button,
  Strings,
  ThemeContext,
  checkIsValidFile,
  colors,
  downloadFile,
  getCSVDocumentAsync,
  getConfigValue,
  getDocumentAsync,
  getFileSize,
} from '@zonofi/shared';
import _ from 'lodash';
import {
  Image,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { getConfigByTableKey, useAppSelector } from '@zonofi/seller-rtk-store';

export interface FileUploadOutput {
  uri: string | null | ArrayBuffer;
  name: string;
  file: File;
  lastModified: number;
  size: number;
}

export interface UploadCustomerScreenProps {
  convertedData: any;
  setParsedData: (data: any) => void;
  screen:
    | ''
    | 'Cfas'
    | 'Divisions'
    | 'Head Divisions'
    | 'Customers'
    | 'Products'
    | 'Schemes';
  setFileName: (str: any) => void;
}

export const BulkUploadView: React.FC<UploadCustomerScreenProps> = ({
  convertedData,
  setParsedData,
  screen,
  setFileName,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const textStyle = {
    color: theme.text.primary,
  };

  const [error, setError] = useState('');

  const [fileSize, setFileSize] = useState({ size: 0, unit: 'bytes' });
  const [cancelUploadWarningModal, setCancelUploadWarningModal] =
    useState(false);

  const columnConfig = useAppSelector(
    getConfigByTableKey(
      screen === 'Cfas'
        ? 'bulkCfaUpload'
        : screen === 'Divisions'
        ? 'bulkDivisionUpload'
        : 'bulkHeadDivisionUpload'
    )
  );
  const selectedConfig = columnConfig;

  const [fileUploaded, setFileUploaded] = useState(false);
  const [uploadedFileDetails, setUploadedFileDetails] = useState<any>();

  const [fileData, setFileData] = useState<any>();

  function convertToObjects(data: any) {
    return data.map((item: any) => {
      const newObj = {};
      Object.entries(item).forEach(([key, value]) => {
        const keys = key.split('/');
        let currentObj: any = newObj;

        keys.forEach((k, index) => {
          if (!currentObj[k]) {
            if (index === keys.length - 1) {
              currentObj[k] = value;
            } else {
              currentObj[k] = {};
            }
          }
          currentObj = currentObj[k];
        });
      });
      return newObj;
    });
  }

  const cfa_sample_file_url =
    getConfigValue('BULK_UPLOAD_SAMPLE_FILE_URL_CFA') || '';
  const division_sample_file_url =
    getConfigValue('BULK_UPLOAD_SAMPLE_FILE_URL_DIVISION') || '';
  const head_division_sample_file_url =
    getConfigValue('BULK_UPLOAD_SAMPLE_FILE_URL_HEADDIVISION') || '';

  const downloadSampleCsv = () => {
    if (screen === 'Cfas') {
      Linking.openURL(cfa_sample_file_url);
    } else if (screen === 'Divisions') {
      Linking.openURL(division_sample_file_url);
    } else if (screen === 'Head Divisions') {
      Linking.openURL(head_division_sample_file_url);
    }
  };

  useEffect(() => {
    if (uploadedFileDetails) {
      const fileSize = getFileSize(uploadedFileDetails.size);
      if (fileSize.size > 5 && fileSize.unit === 'mb') {
        setError(Strings.FILE_SIZE_EXCEEDED_ERROR);
      } else if (!checkIsValidFile(uploadedFileDetails)) {
        setError(Strings.INVALID_FILE_FORMAT_ERROR);
      } else {
        setFileSize(fileSize);
        setError('');
      }
    }
  }, [uploadedFileDetails]);

  const cancelUpload = () => {
    setUploadedFileDetails(undefined);
    setFileUploaded(false);
  };

  const openFileSelector = () => {
    getDocumentAsync({})
      .then(async (result) => {
        const file = result?.output?.[0]?.file;
        setUploadedFileDetails(file);
        setFileUploaded(true);
      })
      .catch((err) => {
        console.log('err: ', err);
      });
  };

  const pickCustomersDocuments = async () => {
    const result = await getCSVDocumentAsync({
      type: 'text/csv',
      multiple: false,
      mapper: [],
      convertHeaderToCamelCase: true,
    });
    return result;
  };

  const handleFileUpload = async () => {
    const fileUploadResult: any = await pickCustomersDocuments();

    let validCsvHeaders: any = false;

    if (fileUploadResult.type !== 'fail') {
      const { data } = fileUploadResult.output[0];
      const fileKeys = data?.length > 0 ? Object?.keys(data?.[0]) : [];
      const configKeys =
        selectedConfig && Object.keys(selectedConfig).slice(0, -1);
      validCsvHeaders = configKeys?.every((i) => fileKeys?.includes(i));
      if (!validCsvHeaders) {
        setFileUploaded(true);
        setError('Invalid headers in csv');
        return;
      }
    }

    if (validCsvHeaders && fileUploadResult.type !== 'fail') {
      const { name, type, size } = fileUploadResult.output[0];
      setFileUploaded(true);
      setUploadedFileDetails({ name, type, size });
      const data = convertToObjects(fileUploadResult?.output[0]?.data);

      let reformed = data;

      if (screen === 'Customers') {
        reformed = data?.map((i: any) => {
          const obj = {
            ...i,
            ...i?.customerDetails,
            cfa: i?.cfa
              ?.split(',')
              ?.map((i: any) => ({ cfaCode: i, id: i, mainText: i })),
          };
          delete obj.customerDetails;
          return obj;
        });
      } else if (screen === 'Products') {
        reformed = data?.map((i: any) => {
          return {
            ...i,
            divisionCFACodes:
              Object?.keys(i?.divisionCFACodes)?.length > 0
                ? Object?.values(i?.divisionCFACodes)
                : [],
            productVariants:
              Object?.keys(i?.productVariants)?.length > 0
                ? Object?.values(i?.productVariants)?.map((item: any) => ({
                    ...item,
                    facets:
                      Object?.keys(item?.facets)?.length > 0
                        ? Object?.values(item?.facets)?.map((item: any) => ({
                            ...item,
                            facetValues:
                              Object?.keys(item?.facetValues)?.length > 0
                                ? Object?.values(item?.facetValues)
                                : [],
                          }))
                        : [],
                  }))
                : [],
          };
        });
      } else if (screen === 'Schemes') {
        reformed = data?.map((i: any) => {
          const skus: any = [];
          const stateCodes: any = [];
          const obj: any = {};
          Object.entries(i).forEach(([key, value]) => {
            if (key?.match('skus') && value) {
              skus.push(value);
            } else if (key?.match('stateCodes') && value) {
              stateCodes.push(value);
            } else {
              if (key === 'stateCodes' && !obj[key]) {
                obj[key] = [];
              } else if (key === 'customerCodes' && !obj[key]) {
                obj[key] = [];
              } else {
                obj[key] = value;
              }
            }
          });
          if (!Object.keys(i)?.includes('batchNo')) {
            obj['skus'] = [...skus];
          }
          obj['stateCodes'] = [...stateCodes];
          return obj;
        });
      } else if (screen === 'Head Divisions') {
        reformed = data;
      } else if (screen === 'Divisions') {
        reformed = data;
      } else if (screen === 'Cfas') {
        reformed = data;
      }
      setFileData(reformed);
    } else {
      setFileUploaded(true);
      setError('Please upload csv file only');
    }
  };

  const uploadFile = () => {
    handleFileUpload();
  };

  return (
    <View
      style={{
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <View
        style={{
          width: '42%',
          height: 'auto',
          backgroundColor: '#FFFFFF',
          borderRadius: 12,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <View style={{ marginBottom: 20, marginTop: 30 }}>
          <Image
            resizeMode="contain"
            source={{ uri: PNGS.Upload2X }}
            style={{
              width: '30vw',
              height: '20vh',
            }}
          />
        </View>
        <Text
          style={{
            color: '#414854',
            marginBottom: 25,
            fontSize: 20,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
          }}
        >
          Instructions
        </Text>
        <View style={{ width: '75%' }}>
          <View
            style={{
              display: 'flex',
              flexDirection: 'row',
              marginBottom: 10,
            }}
          >
            <Text
              style={{
                color: '#414854',
                marginBottom: 10,
                fontSize: 14,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
                fontWeight: '400',
              }}
            >
              1. Download the CSV file format here.
            </Text>
            <TouchableOpacity
              style={{
                backgroundColor: '#33A7E814',
                flexDirection: 'row',
                justifyContent: 'space-between',
                height: 'auto',
                padding: 4,
                alignItems: 'center',
                marginLeft: 10,
                borderRadius: 3,
              }}
              onPress={downloadSampleCsv}
            >
              <View>
                {' '}
                <Icon
                  type="feather"
                  name="download"
                  color={'#33A7E8'}
                  size={13}
                  style={styles.uploadIcon}
                />
              </View>
              <TouchableOpacity onPress={downloadSampleCsv}>
                <Text
                  style={{
                    color: '#33A7E8',
                    fontSize: 12,
                    fontWeight: '400',
                    marginLeft: 3,
                    fontFamily: theme.fontConfig.semiBold.fontFamily,
                  }}
                >
                  Download Format
                </Text>
              </TouchableOpacity>
            </TouchableOpacity>
          </View>
          <Text
            style={{
              marginBottom: 15,
              color: '#414854',
              fontSize: 14,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              fontWeight: '400',
            }}
          >
            {`2. Fill in the ${
              screen ? screen : 'customer'
            } data for each column in csv file and save.`}
          </Text>
          <Text
            style={{
              marginBottom: 35,
              color: '#414854',
              fontSize: 14,
              fontWeight: '400',
              fontFamily: theme.fontConfig.semiBold.fontFamily,
            }}
          >
            3. Upload the file with the {screen} info below, and we’ll tidy up
            the details on our end. Easy peasy!
          </Text>
          <View>
            <View>
              <View>
                <View>
                  {fileUploaded ? (
                    <View
                      style={[
                        styles.fileBox,
                        {
                          backgroundColor: '#33A7E814',
                          height: '18vh',
                          marginBottom: 20,
                          borderRadius: 3,
                        },
                      ]}
                    >
                      <Icon
                        type="antdesign"
                        name="file1"
                        color={textStyle.color}
                        size={24}
                        style={styles.uploadIcon}
                      />
                      <Text
                        style={[
                          textStyle,
                          styles.fileName,
                          {
                            fontFamily: theme.fontConfig.regular.fontFamily,
                          },
                        ]}
                      >
                        {uploadedFileDetails?.name}
                      </Text>
                      <View style={styles.flexRow}>
                        <Text
                          style={[styles.fileTypes, theme.fontConfig.italic]}
                        >
                          {`${fileSize.size} ${fileSize.unit} - `}
                        </Text>
                        <Text
                          style={[
                            styles.fileTypes,
                            {
                              ...theme.fontConfig.italic,
                              color: !_.isEmpty(error)
                                ? theme.status.danger
                                : theme.status.success,
                            },
                          ]}
                        >
                          {!_.isEmpty(error) ? error : `Uploaded`}
                        </Text>
                      </View>
                      <View
                        style={{
                          backgroundColor: !_.isEmpty(error)
                            ? theme.status.danger
                            : theme.status.success,
                          height: 3,
                          borderRadius: 5,
                          width: 150,
                          alignSelf: 'center',
                          marginVertical: 10,
                        }}
                      />
                      {!_.isEmpty(error) ? (
                        <Text
                          style={{
                            ...theme.fontConfig.bold,
                            color: colors.steelBlue.color,
                            fontSize: 14,
                          }}
                          onPress={() => cancelUpload()}
                        >
                          Reupload File
                        </Text>
                      ) : (
                        <Text
                          style={{
                            ...theme.fontConfig.bold,
                            color: colors.steelBlue.color,
                            fontSize: 14,
                          }}
                          onPress={() => {
                            cancelUpload();
                            setCancelUploadWarningModal(false);
                          }}
                        >
                          Cancel Upload
                        </Text>
                      )}
                    </View>
                  ) : (
                    <TouchableOpacity
                      style={[
                        styles.fileBox,
                        {
                          backgroundColor: '#33A7E814',
                          height: '15vh',
                          marginBottom: 20,
                          borderRadius: 3,
                        },
                      ]}
                      onPress={uploadFile}
                    >
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}
                      >
                        <Icon
                          type="feather"
                          name="upload"
                          color={textStyle.color}
                          size={13}
                          style={styles.uploadIcon}
                        />
                        <Text
                          style={[
                            textStyle,
                            {
                              fontFamily: theme.fontConfig.regular.fontFamily,
                              marginLeft: 5,
                            },
                          ]}
                        >
                          Upload File
                        </Text>
                      </View>
                      <Text
                        style={[
                          styles.fileTypes,
                          {
                            fontFamily: theme.fontConfig.italic.fontFamily,
                          },
                        ]}
                      >
                        {Strings.UPLOAD_CSV_FILE_TYPES}
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
                <View
                  style={{
                    marginBottom: 40,
                    paddingTop: 10,
                    flex: 1,
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <Button
                    disabled={!(fileUploaded && _.isEmpty(error))}
                    variant={
                      fileUploaded && _.isEmpty(error) ? 'gradient' : 'plain'
                    }
                    text={`Import ${screen ? screen : 'Customers'}`}
                    onPress={() => {
                      if (screen) {
                        setParsedData(fileData);
                        setFileName(uploadedFileDetails?.name);
                        cancelUpload();
                      }
                    }}
                    outerStyle={{ width: '80%' }}
                    gradientColors={Object.values(theme.gradientButton)}
                    plainColor={theme.disabledButton.background}
                    textStyle={[
                      theme.fontConfig.bold,
                      {
                        textAlign: 'center',
                        color:
                          fileUploaded && _.isEmpty(error)
                            ? colors.white.color
                            : theme.disabledButton.text,
                      },
                    ]}
                  />
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  listItem: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    cursor: 'pointer',
    alignItems: 'center',
    flexDirection: 'row',
  },
  listText: {
    paddingLeft: 8,
    fontSize: 16,
  },
  contentContainer: {
    margin: 10,
    marginTop: 0,
    paddingHorizontal: '2%',
    paddingVertical: '2%',
    borderRadius: 6,
    flex: 1,
    textAlign: 'center',
  },
  contentMain: {
    width: '40%',
    height: '100%',
    alignSelf: 'center',
  },
  contentSectionOne: {
    // flex: 1,
    height: '30%',
  },
  title: {
    fontWeight: '800',
    fontSize: 30,
  },
  contentSectionTwo: {
    flex: 1,
    textAlign: 'left',
  },
  fileBox: {
    width: '100%',
    height: '50%',
    border: '2px dashed #D5DBE8',
    padding: '5%',
    textAlign: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  button: {
    padding: 15,
    borderRadius: 6,
    backgroundColor: '#DFE0E0',
  },
  nextStep: {
    color: '#9295A5',
  },
  fileTypes: {
    color: '#9295A5',
  },
  buttonText: {
    color: '#808285',
  },
  uploadIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '1%',
  },
  fileName: {
    marginBottom: 6,
  },
  flexRow: {
    flexDirection: 'row',
    justifyContent: 'center',
  },

  warningModalContentSectionOne: {
    width: '80%',
    marginHorizontal: 'auto',
    alignItems: 'center',
  },
  warningModalIconContainer: {
    marginVertical: '5%',
  },
  warningModalTitleContainer: {
    marginVertical: '3%',
  },
  warningModalTitle: {
    fontSize: 26,
  },
  warningModalDescriptionContainer: {
    marginVertical: '8%',
    textAlign: 'center',
    justifyContent: 'center',
  },
  warningModalDescription: {
    fontSize: 15,
    marginBottom: '2%',
  },
  warningModalButtonContainer: {
    marginVertical: '2%',
    fontSize: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  warningModalReturnButton: {
    width: '45%',
    marginRight: '1%',
    paddingVertical: '1%',
    border: '1px solid #5281B0',
    borderRadius: 10,
    justifyContent: 'center',
  },
  warningModalButton: {
    fontSize: 15,
  },
  warningModalButtonOuterStyle: {
    width: '45%',
  },
  warningCancelButtonText: {
    color: '#5281B0',
  },
});

export default BulkUploadView;
