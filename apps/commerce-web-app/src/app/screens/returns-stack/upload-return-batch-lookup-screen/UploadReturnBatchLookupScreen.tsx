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
  Strings,
} from '@zonofi/shared';
import {
  UploadReturnFileRequest,
  dispatch,
  getPrincipalWorkspaceDetails,
  getSelectedCfa,
  getSelectedCustomerDetails,
  getSelectedHeadDivision,
  updateHeaderVisible,
  updateSelectedCategory,
  getSelectedCategory,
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
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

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
  const [errorMessage, setErrorMessage] = useState<any>('');
  const selectedHeadDivison = useAppSelector(getSelectedHeadDivision);
  const [ticketId, setTicketId] = useState('');
  const navigate = useNavigate();
  const selectedCategory = useAppSelector(getSelectedCategory)

  const category = selectedCategory?.id === 'expired' ? 'E' :  selectedCategory?.id === 'notExpired' ? 'NE' : ''

  const openFileSelector = () => {
    getDocumentAsync({})
      .then((result) => {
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
    const params: UploadReturnFileRequest = {
      customerId: selectedPrincipal.inviteId || selectedCustomer?.id,
      importSource: 'upload',
      parserType: 'C2D_RETURNS',
      cfaId: isCfa ? '' : selectedCfa?.id,
      headDivisionId: selectedHeadDivison?.id,
      category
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
    if (uploadFileResponse?.isError) {
      setRedirectToMapping(false);
      try {
        let errData = (uploadFileResponse?.error as any)?.data;
        if (errData?.message?.stack?.toLowerCase().includes('ticket')) {
          setErrorMessage(Strings.UPLOAD_RETURN_TICKET_CREATED);
          setTicketId(
            errData?.message?.stack?.split('-')[1]?.trim()?.split('\n')[0]
          );
        } else {
          setErrorMessage('Something went wrong');
        }
      } catch (err) {
        setErrorMessage('Something went wrong');
      }
      setUploadErrorModal(true);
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
      dispatch(updateSelectedCategory({id: '', name: ''}))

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
      if (selectedCfa?.name === '' || selectedHeadDivison?.id === '') {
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

  const loggedInUserType = useGetLoggedInUserType();

  const renderUploadErrorModal = () => {
    return (
      <View>
        <View style={styles.warningModalContentSectionOne}>
          <View style={styles.warningModalIconContainer}>
            {ticketId !== '' ? (
              <Image
                source={{ uri: SVGS.Ticket }}
                style={{
                  height: 100,
                  width: 100,
                }}
              />
            ) : (
              <Image
                source={{ uri: SVGS.WarningSymbol }}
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
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                  color: theme.text.primary,
                },
              ]}
            >
              {ticketId !== '' ? 'Ticket Created!' : 'Something went wrong!'}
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
            <Text
              style={[
                styles.warningModalDescription,
                {
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  color: theme.text.primary,
                },
              ]}
            >
              {ticketId !== ''
                ? `Freshdesk Ticket-ID : #${ticketId?.trim()}`
                : null}
            </Text>
          </View>
        </View>
        <View style={[styles.warningModalButtonContainer]}>
          {/* <Button
            variant={'gradient'}
            text={'Create Return Manually'}
            onPress={() => {
              if (loggedInUserType === 'distributor') {
                navigate(
                  CUSTOMER_COMMERCE_APP_ROUTES.MANUAL_RETURN.method(
                    selectedPrincipalName
                  )
                );
              } else {
                navigate(
                  CFA_COMMERCE_APP_ROUTES.MANUAL_RETURN_SELECT_CUSTOMER,
                  { state: { parentPath: '/admin/returns' } }
                );
              }
            }}
            gradientColors={Object.values(theme.gradientButton)}
            textStyle={[
              {
                fontFamily: theme.fontConfig.medium.fontFamily,
                color: colors.white.color,
              },
              { ...styles.warningModalButton },
            ]}
            outerStyle={{ marginBottom: 10 }}
          /> */}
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
