import React, { useContext, useEffect, useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {
  ThemeContext,
  getDocumentAsync,
  FileUploadOutput,
} from '@zonofi/shared';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  dispatch,
  getPrincipalWorkspaceDetails,
  getSelectedCustomerDetails,
  updateHeaderVisible,
  updateSelectedCustomer,
  useAppSelector,
  useUploadOrderFileMutation,
} from '@zonofi/seller-rtk-store';
import { UploadOrderScreen } from '../upload-order-screen/UploadOrderScreen';
import { ProductsMappingScreen } from '../products-mapping-screen/ProductsMappingScreen';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../navigation';
import { SearchAndAddProductsHeader, UploadOrderHeader } from '@zonofi/commerce-order-stack';

export const UploadOrderProductsMappingScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const [fetch, uploadFileResponse] = useUploadOrderFileMutation();
  const [fileUploaded, setFileUploaded] = useState(false);
  const [uploadedFileDetails, setUploadedFileDetails] =
    useState<FileUploadOutput>();
  const [redirectToMapping, setRedirectToMapping] = useState(false);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const isCfa = selectedPrincipal.isCfa;

  const [mappingProducts, setMappingProducts] = useState(true);
  const navigate = useNavigate();

  const openFileSelector = () => {
    console.log('File selector opened');
    getDocumentAsync({})
      .then((res) => {
        console.log('res: ', res?.output);
        setUploadedFileDetails(res?.output[0]);
        setFileUploaded(true);
      })
      .catch((err) => {
        console.log('err: ', err);
      });
  };

  const uploadFile = () => {
    setRedirectToMapping(true);
    console.log('Called uploadFile');
    const formData = new FormData();
    formData.append('file', uploadedFileDetails.file);
    fetch({
      principalWorkspaceId: selectedPrincipal.sellerId,
      params: {
        customerId: selectedPrincipal.inviteId || selectedCustomer?.id,
        importSource: 'upload',
        parserType: 'C2D_ORDER',
      },
      body: formData,
    });
  };

  useEffect(() => {
    if (uploadFileResponse?.isLoading) {
      setMappingProducts(true);
    } else {
      setMappingProducts(false);
    }
  }, [uploadFileResponse?.isLoading]);

  console.log('uploadFileResponse: ', uploadFileResponse);

  const goBack = () => {
    if(isCfa){
      dispatch(updateSelectedCustomer(''));
      navigate(ROUTES.CFA_ORDER_LIST);
    }else{
      dispatch(updateHeaderVisible(true));
      navigate(ROUTES.PRINCIPAL_ORDER_LIST);
    }
  };

  useEffect(() => {
    dispatch(updateHeaderVisible(false));
  }, []);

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
      {/* <SearchAndAddProductsHeader
        goBack={goBack}
        goBackText={'Search & Add Products'}
      /> */}
      {!redirectToMapping && (
        <UploadOrderScreen
          fileUploaded={fileUploaded}
          uploadedFileDetails={uploadedFileDetails}
          openFileSelector={openFileSelector}
          uploadFile={uploadFile}
        />
      )}
      {redirectToMapping && (
        <ProductsMappingScreen
          mappingProducts={mappingProducts}
          data={uploadFileResponse?.data}
          goBack={goBack}
        />
      )}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({});
