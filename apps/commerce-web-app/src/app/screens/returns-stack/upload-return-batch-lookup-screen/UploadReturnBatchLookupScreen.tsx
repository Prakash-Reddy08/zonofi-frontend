import React, { useContext, useEffect, useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {
  ALL_ROUTES,
  ALL_ROUTES_VARIABLES,
  Modal,
  ThemeContext,
  getDocumentAsync,
  Button,
  colors,
  CUSTOMER_COMMERCE_APP_ROUTES,
  CFA_COMMERCE_APP_ROUTES,
} from '@zonofi/shared';
import {
  dispatch,
  getPrincipalWorkspaceDetails,
  getSelectedCfa,
  getSelectedCustomerDetails,
  updateHeaderVisible,
  updateSelectedCfa,
  updateSelectedCustomerDetails,
  useAppSelector,
  useUploadReturnFileMutation,
} from '@zonofi/seller-rtk-store';
import { UploadReturnScreen } from '../upload-return-screen/UploadReturnScreen';
import { BatchNumberLookupScreen } from '../batch-number-lookup-screen/BatchNumberLookupScreen';
import { useNavigate } from 'react-router-dom';
import { UploadReturnHeader } from '@zonofi/commerce-order-stack';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SVGS } from '@zonofi/commerce-design-system';
import { Toast } from '@zonofi/seller-design-system';

export const UploadReturnBatchLookupScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const [uploadAPI, uploadFileResponse] = useUploadReturnFileMutation();
  const [fileUploaded, setFileUploaded] = useState(false);
  const [uploadedFileDetails, setUploadedFileDetails] = useState<File>();
  const [redirectToMapping, setRedirectToMapping] = useState(false);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedPrincipalName = selectedPrincipal?.spaceName;
  const isCfa = selectedPrincipal.isCfa;
  const [uploadErrorModal, setUploadErrorModal] = useState(false);
  const selectedCfa = useAppSelector(getSelectedCfa);
  const [toast, setToast] = useState(false);
  const [ticketCreated, setTicketCreated] = useState(false);
  const [errorMessage, setErrorMessage] = useState<any>('');

  console.log('selectedPrincipal: ', selectedPrincipal);
  const navigate = useNavigate();

  const openFileSelector = () => {
    getDocumentAsync({})
      .then((result) => {
        console.log('res: ', result?.output);
        const file = result?.output[0].file;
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
    let params = {
      customerId: selectedPrincipal.inviteId || selectedCustomer?.id,
      importSource: 'upload',
      parserType: 'C2D_ORDER',
      cfaId: isCfa ? '' : selectedCfa?.id,
    };
    uploadAPI({
      principalWorkspaceId: selectedPrincipal.sellerId,
      params: params,
      body: formData,
    });
  };

  const cancelUpload = () => {
    setUploadedFileDetails(undefined);
    setFileUploaded(false);
  };

  useEffect(() => {
    console.log(uploadFileResponse);
    if (uploadFileResponse?.isError) {
      setRedirectToMapping(false);
      // setUploadErrorModal(true);
    }
  }, [uploadFileResponse]);

  const goBack = () => {
    if (isCfa) {
      dispatch(
        updateSelectedCustomerDetails({
          id: '',
          name: '',
        })
      );
      navigate(CFA_COMMERCE_APP_ROUTES.RETURNS_LIST);
    } else {
      dispatch(updateHeaderVisible(true));
      dispatch(
        updateSelectedCfa({
          id: '',
          name: '',
        })
      );
      navigate(
        CUSTOMER_COMMERCE_APP_ROUTES.RETURNS_LIST.method(selectedPrincipalName)
      );
    }
  };

  useEffect(() => {
    dispatch(updateHeaderVisible(false));
    if (isCfa) {
      if (selectedCustomer?.name === '') {
        goBack();
      }
    } else {
      if (selectedCfa?.name === '') {
        goBack();
      }
    }
  }, []);

  useEffect(() => {
    if (
      !uploadFileResponse?.isLoading &&
      uploadFileResponse?.status === 'fulfilled' &&
      !uploadFileResponse?.data?.isTemplateError
    ) {
      setToast(true);
    }
  }, [uploadFileResponse?.isLoading]);

  useEffect(() => {
    if (toast) {
      setTimeout(() => setToast(false), 5000);
    }
  }, [toast]);

  useEffect(() => {
    if (uploadFileResponse?.isSuccess) {
      let errData = (uploadFileResponse?.error as any)?.data;
      console.log(uploadFileResponse, 'return order error response');
      if (uploadFileResponse?.data?.isTemplateError) {
        // let msg = `${errData?.variables?.message}. \nA ticket has been created. <Text>Please do not upload the same file for the next 48hrs.</Text>`;
        let msg = (
          <Text>
            {errData?.isTemplateError}. A ticket has been created.{' '}
            <b>Please do not upload the same file for the next 48hrs.</b>
          </Text>
        );
        setErrorMessage(msg);
        setTicketCreated(true);
        setRedirectToMapping(false);
        setUploadErrorModal(true);
      }
    }
  }, [uploadFileResponse]);

  const goToProductsPage = () => {
    dispatch(updateHeaderVisible(false));
    //  navigateFunctions.navigateToManualOrderFromCreateOrderDropdown();
  };

  const renderUploadErrorModal = () => {
    return (
      <View>
        <View style={styles.warningModalContentSectionOne}>
          <View style={styles.warningModalIconContainer}>
            <Image
              source={{ uri: SVGS.Ticket }}
              style={{
                height: 100,
                width: 100,
              }}
            />
          </View>
          <View style={[styles.warningModalTitleContainer]}>
            <Text
              style={[
                styles.warningModalTitle,
                {
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                  color: theme.text.primary,
                },
              ]}
            >
              Ticket Created!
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
              <Text>
                File not mapped - Template not found during parsing.. A ticket
                has been created.{' '}
                <b>Please do not upload the same file for the next 48hrs.</b>
              </Text>
            </Text>
            <Text
              style={[
                styles.warningModalDescription,
                {
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  color: theme.text.primary,
                },
              ]}
            >
              Freshdesk Ticket-ID : undefined
            </Text>
          </View>
        </View>
        <View
          style={[
            styles.warningModalButtonContainer,
            { flexDirection: 'column' },
          ]}
        >
          <>
            <TouchableOpacity
              style={[styles.warningModalReturnButton, { width: '100%' }]}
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
                Go to Returns
              </Text>
            </TouchableOpacity>
          </>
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
      <UploadReturnHeader
        goBack={goBack}
        goBackText={'Create Return'}
        redirectToMapping={redirectToMapping}
      />
      {!redirectToMapping && (
        <UploadReturnScreen
          fileUploaded={fileUploaded}
          uploadedFileDetails={uploadedFileDetails}
          openFileSelector={openFileSelector}
          uploadFile={uploadFile}
          cancelUpload={cancelUpload}
        />
      )}
      {redirectToMapping && (
        <BatchNumberLookupScreen
          mappingProducts={uploadFileResponse?.isLoading}
          uploadFileResponse={uploadFileResponse?.data}
          goBack={goBack}
        />
      )}
      <Modal
        open={uploadErrorModal}
        onClickClose={() => setUploadErrorModal(false)}
        modalContent={renderUploadErrorModal()}
        customModalStyle={{
          width: '30%',
          padding: '2%',
        }}
        customModalCloseButtonStyle={{
          color: '#9295A5',
        }}
      />
      <Toast
        open={toast}
        setToast={() => setToast(false)}
        showButton={false}
        title={'Return order created successfully'}
        description={`The return order has been successfully and is currently in draft status. Please proceed to review the return order.`}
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
