import React, { useContext, useEffect, useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {
  Button,
  Modal,
  Strings,
  ThemeContext,
  colors,
  getDocumentAsync,
} from '@zonofi/shared';
import {
  dispatch,
  getPrincipalWorkspaceDetails,
  getSelectedCustomerDetails,
  updateHeaderVisible,
  updateSelectedCustomerDetails,
  useAppSelector,
  useUploadOrderFileMutation,
} from '@zonofi/seller-rtk-store';
import { UploadOrderScreen } from '../upload-order-screen/UploadOrderScreen';
import { ProductsMappingScreen } from '../products-mapping-screen/ProductsMappingScreen';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../navigation';
import { UploadOrderHeader } from '@zonofi/commerce-order-stack';
import _ from 'lodash';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SVGS } from '@zonofi/commerce-design-system';

export const UploadOrderProductsMappingScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const [uploadAPI, uploadFileResponse] = useUploadOrderFileMutation();
  const [fileUploaded, setFileUploaded] = useState(false);
  const [uploadedFileDetails, setUploadedFileDetails] = useState<File>();
  const [redirectToMapping, setRedirectToMapping] = useState(false);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const isCfa = selectedPrincipal.isCfa;
  const [mappingProducts, setMappingProducts] = useState(true);
  const [uploadErrorModal, setUploadErrorModal] = useState(false);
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
    if (uploadFileResponse?.isLoading) {
      setMappingProducts(true);
    } else {
      setMappingProducts(false);
    }
  }, [uploadFileResponse?.isLoading]);

  useEffect(() => {
    if (uploadFileResponse?.isError) {
      setRedirectToMapping(false);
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
      navigate(ROUTES.CFA_ORDER_LIST);
    } else {
      dispatch(updateHeaderVisible(true));
      navigate(ROUTES.PRINCIPAL_ORDER_LIST);
    }
  };

  useEffect(() => {
    dispatch(updateHeaderVisible(false));
  }, []);

  const renderUploadErrorModal = () => {
    return (
      <View>
        <View style={styles.warningModalContentSectionOne}>
          <View style={styles.warningModalIconContainer}>
            <Image
              source={{ uri: SVGS.WarningSymbol }}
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
              Warning!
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
              {(uploadFileResponse?.error as any)?.data.message ===
              'PO File with same name already exists'
                ? Strings.UPLOAD_ORDER_FILE_ALREADY_USED
                : (uploadFileResponse?.error as any)?.data.message}
            </Text>
          </View>
        </View>
        <View style={styles.warningModalButtonContainer}>
          <TouchableOpacity
            style={[styles.warningModalReturnButton]}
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
                  color: theme.text.primary,
                },
              ]}
            >
              Close
            </Text>
          </TouchableOpacity>
          <Button
            variant={'gradient'}
            text={'Proceed to Order'}
            onPress={() => {
              setUploadErrorModal(false);
              goBack();
            }}
            gradientColors={Object.values(theme.gradientButton)}
            textStyle={[
              {
                fontFamily: theme.fontConfig.medium.fontFamily,
                color: colors.white.color,
              },
              { ...styles.warningModalButton },
            ]}
            outerStyle={styles.warningModalButtonOuterStyle}
          />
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
        <UploadOrderScreen
          fileUploaded={fileUploaded}
          uploadedFileDetails={uploadedFileDetails}
          openFileSelector={openFileSelector}
          uploadFile={uploadFile}
          cancelUpload={cancelUpload}
        />
      )}
      {redirectToMapping && (
        <ProductsMappingScreen
          mappingProducts={mappingProducts}
          data={uploadFileResponse?.data}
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
