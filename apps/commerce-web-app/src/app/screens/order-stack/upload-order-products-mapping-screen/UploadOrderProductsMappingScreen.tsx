import React, { useContext, useEffect, useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {
  Button,
  CFA_COMMERCE_APP_ROUTES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  Modal,
  SHARED_SVGS,
  Strings,
  ThemeContext,
  colors,
  getDocumentAsync,
} from '@zonofi/shared';
import {
  dispatch,
  getNavigateFunctions,
  getPrincipalWorkspaceDetails,
  getSelectedCustomerDetails,
  updateHeaderVisible,
  useAppSelector,
  useUploadOrderFileMutation,
  DocumentMimeTypes,
} from '@zonofi/seller-rtk-store';
import { UploadOrderScreen } from '../upload-order-screen/UploadOrderScreen';
import { ProductsMappingScreen } from '../products-mapping-screen/ProductsMappingScreen';
import { useNavigate } from 'react-router-dom';
import { UploadOrderHeader } from '@zonofi/commerce-order-stack';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SVGS } from '@zonofi/commerce-design-system';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import * as XLSX from 'xlsx';
import IframeComm from 'react-iframe-comm';
interface fileData {
  uri: string;
  type: string;
  data: any;
}

export const UploadOrderProductsMappingScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const [uploadAPI, uploadFileResponse] = useUploadOrderFileMutation();
  const [fileUploaded, setFileUploaded] = useState(false);
  const [uploadedFileDetails, setUploadedFileDetails] = useState<File>();
  const [redirectToMapping, setRedirectToMapping] = useState(false);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [uploadErrorModal, setUploadErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState<any>('');
  const [ticketCreated, setTicketCreated] = useState(false);
  const [excelData, setExcelData] = useState([]);
  const [fileData, setFileData] = useState<fileData>({
    uri: '',
    type: '',
    data: '',
  });

  const navigate = useNavigate();

  const cfaView = useGetLoggedInUserType() === 'cfa';

  const openFileSelector = () => {
    getDocumentAsync({})
      .then((result) => {
        const file = result?.output[0].file;
        setFileData({
          uri: result?.output[0].uri as string,
          type: result?.output[0].file.type,
          data: result?.output[0].data,
        });
        setUploadedFileDetails(file);
        setFileUploaded(true);
      })
      .catch((err) => {
        console.log('err: ', err);
      });
  };

  const uploadFile = () => {
    setRedirectToMapping(true);
    const formData = new FormData();
    formData.append('file', uploadedFileDetails);
    uploadAPI({
      principalWorkspaceId: selectedPrincipal.sellerId,
      params: {
        customerId: selectedPrincipal.inviteId || selectedCustomer?.id,
        importSource: 'upload',
        parserType: 'C2D_ORDER',
      },
      body: formData,
    });
  };

  const cancelUpload = () => {
    setUploadedFileDetails(undefined);
    setFileUploaded(false);
  };

  useEffect(() => {
    if (uploadFileResponse?.isError) {
      let errData = (uploadFileResponse?.error as any)?.data;
      if (
        errData?.message?.stack?.includes(
          'PO File with same name already exists\n'
        )
      ) {
        setErrorMessage(Strings.UPLOAD_ORDER_FILE_ALREADY_USED);
      } else if (errData?.variables?.message.includes('Template not found')) {
        let msg = (
          <Text>
            {errData?.variables?.message}. A ticket has been created.{' '}
            <b>Please do not upload the same file for the next 15 minutes.</b>
          </Text>
        );
        setErrorMessage(msg);
        setTicketCreated(true);
      } else {
        setErrorMessage('Something went wrong!');
      }
      setRedirectToMapping(false);
      setUploadErrorModal(true);
    }
  }, [uploadFileResponse]);

  const goBack = () => {
    if (cfaView) {
      navigate(CFA_COMMERCE_APP_ROUTES.ORDERS_LIST);
    } else {
      dispatch(updateHeaderVisible(true));
      navigate(
        CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_LIST.method(
          selectedPrincipal?.spaceName
        )
      );
    }
    // navigate(-1);
  };

  useEffect(() => {
    dispatch(updateHeaderVisible(false));
  }, []);

  const navigateFunctions = useAppSelector(getNavigateFunctions);

  const goToProductsPage = () => {
    dispatch(updateHeaderVisible(false));
    navigateFunctions.navigateToManualOrderFromCreateOrderDropdown();
  };

  const renderPdfPreview = (uri: string) => {
    const attributes = {
      src: `${uri}`,
      width: '100%',
      height: '100%',
      frameBorder: 0,
    };
    return (
      <View style={{ width: 500, minHeight: 600 }}>
        <IframeComm
          attributes={{ ...attributes }}
          handleReceiveMessage={() => {}}
        />
      </View>
    );
  };

  useEffect(() => {
    if (
      fileData?.type === DocumentMimeTypes.XLSX ||
      fileData?.type === DocumentMimeTypes.CSV ||
      fileData?.type === DocumentMimeTypes.TXT ||
      fileData?.type === DocumentMimeTypes.XLS
    ) {
      const base64Data = fileData?.data;
      const workbook = XLSX.read(base64Data, { type: 'base64' });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(sheet, { header: 1 });
      setExcelData(jsonData);
    }
  }, [fileData]);

  const renderPreview = () => {
    const maxCells = Math.max(...excelData.map((row) => row.length));
    const padRow = (row, maxCells) => {
      const paddedRow = [...row];
      while (paddedRow.length < maxCells) {
        paddedRow.push('');
      }
      return paddedRow;
    };
    const headerIndex = excelData[0]?.length > 1 ? 0 : 1;
    const paddedHeader = padRow(excelData[0], maxCells);
    return (
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={true}
        showsHorizontalScrollIndicator={true}
      >
        <View style={styles.tableContainer}>
          <View style={styles.tableHeader}>
            {paddedHeader.map((header, index) => (
              <Text
                key={index}
                style={[
                  styles.headerCell,
                  {
                    color: theme.text.primary,
                    fontFamily: theme.fontConfig.semiBold.fontFamily,
                  },
                ]}
              >
                {header}
              </Text>
            ))}
          </View>
          <View style={styles.tableBody}>
            {excelData.slice(1).map((row, rowIndex) => (
              <View key={rowIndex} style={[styles.row]}>
                {padRow(row, maxCells).map((cell, cellIndex) => (
                  <Text
                    key={cellIndex}
                    style={[
                      styles.cell,
                      {
                        color: theme.text.primary,
                        fontFamily:
                          headerIndex === rowIndex + 1
                            ? theme.fontConfig.semiBold.fontFamily
                            : theme.fontConfig.regular.fontFamily,
                      },
                    ]}
                  >
                    {cell}
                  </Text>
                ))}
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    );
  };

  const getPreview = () => {
    switch (fileData?.type) {
      case DocumentMimeTypes.PDF:
        return renderPdfPreview(fileData?.uri);
      case DocumentMimeTypes.XLSX:
      case DocumentMimeTypes.CSV:
      case DocumentMimeTypes.TXT:
      case DocumentMimeTypes.XLS:
        return renderPreview();

      default:
        return null;
    }
  };

  const renderUploadErrorModal = () => {
    return (
      <View>
        <View style={styles.warningModalContentSectionOne}>
          <View style={styles.warningModalIconContainer}>
            {ticketCreated ? (
              <Image
                source={{ uri: SVGS.Ticket }}
                style={{
                  height: 100,
                  width: 100,
                }}
              />
            ) : (
              <Image
                source={{ uri: SHARED_SVGS.WarningIcon }}
                style={{
                  height: 100,
                  width: 100,
                }}
              />
            )}
          </View>
          <View style={[styles.warningModalTitleContainer]}>
            <Text
              style={[
                styles.warningModalTitle,
                {
                  fontFamily: theme.fontConfig.bold.fontFamily,
                  color: theme.text.primary,
                },
              ]}
            >
              {ticketCreated ? 'Ticket Created!' : 'Warning!'}
            </Text>
          </View>
          <View style={[styles.warningModalDescriptionContainer, {}]}>
            <Text
              style={[
                styles.warningModalDescription,
                {
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  color: theme.text.primary,
                },
              ]}
            >
              {errorMessage}
            </Text>
            {ticketCreated ? (
              (uploadFileResponse?.error as any)?.data?.variables?.entity ? (
                <Text
                  style={[
                    styles.warningModalDescription,
                    {
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      color: theme.text.primary,
                    },
                  ]}
                >
                  {(uploadFileResponse?.error as any)?.data?.variables?.entity}
                </Text>
              ) : null
            ) : null}
          </View>
        </View>
        <View
          style={[
            styles.warningModalButtonContainer,
            { flexDirection: ticketCreated ? 'column' : 'row' },
          ]}
        >
          {ticketCreated ? (
            <>
              <Button
                variant={'gradient'}
                text={'Search and Add Products'}
                onPress={goToProductsPage}
                gradientColors={Object.values(theme.gradientButton)}
                textStyle={[
                  {
                    fontFamily: theme.fontConfig.medium.fontFamily,
                    color: colors.white.color,
                  },
                  { ...styles.warningModalButton },
                ]}
                outerStyle={{ marginBottom: 10 }}
              />
              <TouchableOpacity
                style={[
                  styles.warningModalReturnButton,
                  { width: ticketCreated ? '100%' : '80%' },
                ]}
                onPress={() => {
                  cancelUpload();
                  goBack();
                }}
              >
                <Text
                  style={[
                    styles.warningCancelButtonText,
                    {
                      fontFamily: theme.fontConfig.medium.fontFamily,
                    },
                  ]}
                >
                  Go to Orders
                </Text>
              </TouchableOpacity>
            </>
          ) : (
            <TouchableOpacity
              style={[styles.warningModalCloseButton]}
              onPress={() => {
                cancelUpload();
                setUploadErrorModal(false);
              }}
            >
              <Text
                style={[
                  styles.warningCancelButtonText,
                  {
                    fontFamily: theme.fontConfig.semiBold.fontFamily,
                  },
                ]}
              >
                Close
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{
        flex: 1,
      }}
    >
      <UploadOrderHeader
        goBack={goBack}
        goBackText={'Create Order'}
        redirectToMapping={redirectToMapping}
      />
      {!redirectToMapping && (
        <View style={{ flexDirection: 'row' }}>
          <UploadOrderScreen
            fileUploaded={fileUploaded}
            uploadedFileDetails={uploadedFileDetails}
            openFileSelector={openFileSelector}
            uploadFile={uploadFile}
            cancelUpload={cancelUpload}
            preview={getPreview()}
          />
        </View>
      )}
      {redirectToMapping && (
        <ProductsMappingScreen
          mappingProducts={uploadFileResponse?.isLoading}
          data={uploadFileResponse?.data}
          goBack={goBack}
        />
      )}

      <Modal
        open={uploadErrorModal}
        onClickClose={() => {
          cancelUpload();
          setUploadErrorModal(false);
        }}
        modalContent={renderUploadErrorModal()}
        customModalStyle={{
          width: '30%',
          padding: '2%',
        }}
        customModalCloseButtonStyle={{
          color: '#9295A5',
        }}
      />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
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
    marginBottom: '3%',
  },
  warningModalButtonContainer: {
    marginVertical: '2%',
    fontSize: 15,
    justifyContent: 'center',
  },
  warningModalReturnButton: {
    marginRight: '1%',
    paddingVertical: 16,
    border: '1px solid #5281B0',
    borderRadius: 10,
    justifyContent: 'center',
  },
  warningModalCloseButton: {
    paddingVertical: 16,
    border: '1px solid #5281B0',
    borderRadius: 10,
    justifyContent: 'center',
    width: '100%',
  },
  warningModalButton: {
    fontSize: 15,
  },
  warningCancelButtonText: {
    color: '#5281B0',
    fontSize: 15,
  },
  ticketId: {
    textDecorationLine: 'underline',
  },
  container: {
    marginLeft: 30,
    width: '99.5%',
  },
  tableContainer: {
    flexDirection: 'column',
    borderWidth: 1,
    width: '101.5%',
    borderColor: 'transparent',
    overflow: 'scroll',
  },
  tableHeader: {
    flexDirection: 'row',
    width: '100%',
    borderLeftWidth: 1,
    borderLeftColor: '#ccc',
  },
  headerCell: {
    flex: 1,
    padding: 10,
    textAlign: 'center',
    borderWidth: 1,
    borderLeftWidth: 0,
    borderColor: '#ccc',
    maxWidth: 145,
    minWidth: 145,
    backgroundColor: '#f0f0f0',
  },
  tableBody: {
    flexDirection: 'column',
    width: '100%',
    borderLeftWidth: 1,
    borderColor: '#ccc',
  },
  row: {
    flexDirection: 'row',
  },
  cell: {
    flex: 1,
    padding: 10,
    textAlign: 'center',
    borderRightWidth: 1,
    borderRightColor: '#ccc',
    maxWidth: 145,
    minWidth: 145,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
});
