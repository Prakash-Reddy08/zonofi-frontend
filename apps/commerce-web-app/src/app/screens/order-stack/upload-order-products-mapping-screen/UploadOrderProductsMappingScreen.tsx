import React, { useContext, useEffect, useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import base64 from 'base-64';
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
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SVGS } from '@zonofi/commerce-design-system';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import XLSX from 'xlsx';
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
  const [fileData, setFileData] = useState<fileData>({
    uri: '',
    type: '',
    data: '',
  });
  const [preview, setPreview] = useState(null);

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
  function getValidBase64String(str) {
    // Remove any whitespace characters from the string
    const trimmedStr = str.trim();

    // Regular expression to match valid Base64 characters
    const base64Regex = /^[A-Za-z0-9+/]*={0,2}$/;

    // Check if the string is already a valid Base64 string
    if (base64Regex.test(trimmedStr)) {
      return trimmedStr;
    }

    // Attempt to fix padding if missing
    const missingPadding = 4 - (trimmedStr.length % 4);
    const paddedStr = trimmedStr + '='.repeat(missingPadding);

    // Check if the padded string is valid Base64
    if (base64Regex.test(paddedStr)) {
      return paddedStr;
    }

    // If the string is still not valid Base64, return null
    return null;
  }

  const decodeBase64AndSetPreview = () => {
    if (fileData?.uri !== '') {
      try {
        console.log('uri', fileData?.uri)

        const binaryString = base64.decode(fileData?.uri);
        console.log('Blob content:', binaryString);
        const byteArray = new Uint8Array(binaryString.length);
        for (let i = 0; i < binaryString.length; i++) {
          byteArray[i] = binaryString.charCodeAt(i);
        }
        const blob = new Blob([byteArray]);

  
        const url = URL.createObjectURL(blob);
        setPreview(url);
        console.log(url, 'url')
      } catch (error) {
        console.error('Error decoding Base64 string:', error);
      }
    };
    }
   

  const renderXlsxPreview = () => {
    const base64Data = fileData?.uri;
    const workbook = XLSX.read(base64Data, { type: 'base64' });
    const htmlContent = XLSX.write(workbook, {
      bookType: 'html',
      bookSST: true,
      type: 'base64',
    });
    const attributes = {
      srcDoc: htmlContent,
      width: '100%',
      height: '100%',
      frameBorder: 0,
    };
    return (
      <div style={{ width: 500, minHeight: 600 }}>
        {preview && <img src={preview} alt="Preview" />}
      </div>
    );
  };
  useEffect(() => {
    decodeBase64AndSetPreview();
  }, [fileData]);

  const getPreview = () => {
    switch (fileData?.type) {
      case DocumentMimeTypes.PDF:
        return renderPdfPreview(fileData?.uri);
      case DocumentMimeTypes.XLSX:
        return renderXlsxPreview();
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
        <View>
          <UploadOrderScreen
            fileUploaded={fileUploaded}
            uploadedFileDetails={uploadedFileDetails}
            openFileSelector={openFileSelector}
            uploadFile={uploadFile}
            cancelUpload={cancelUpload}
          />
          {getPreview()}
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
});
