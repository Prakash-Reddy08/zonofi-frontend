import React, { useContext, useEffect, useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { ErrorVariants, ThemeContext, getDocumentAsync } from '@zonofi/shared';
import {
  dispatch,
  getPrincipalWorkspaceDetails,
  getSelectedCustomerDetails,
  showToast,
  updateHeaderVisible,
  updateSelectedCustomer,
  useAppSelector,
  useUploadOrderFileMutation,
} from '@zonofi/seller-rtk-store';
import { UploadOrderScreen } from '../upload-order-screen/UploadOrderScreen';
import { ProductsMappingScreen } from '../products-mapping-screen/ProductsMappingScreen';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../navigation';
import { UploadOrderHeader } from '@zonofi/commerce-order-stack';
import _ from 'lodash';

export const UploadOrderProductsMappingScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const [fetch, uploadFileResponse] = useUploadOrderFileMutation();
  const [fileUploaded, setFileUploaded] = useState(false);
  const [uploadedFileDetails, setUploadedFileDetails] = useState<File>();
  const [redirectToMapping, setRedirectToMapping] = useState(false);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const isCfa = selectedPrincipal.isCfa;
  const [mappingProducts, setMappingProducts] = useState(true);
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

  console.log('uploadFileResponse: ', uploadFileResponse);

  useEffect(() => {
    if (uploadFileResponse?.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: `${(uploadFileResponse?.error as any)?.data?.message}`,
          responseStatus: 'WARNING',
          type: ErrorVariants.WARNING,
        })
      );
    }
  }, [uploadFileResponse]);

  const goBack = () => {
    if (isCfa) {
      dispatch(updateSelectedCustomer(''));
      navigate(ROUTES.CFA_ORDER_LIST);
    } else {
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
    </LinearGradient>
  );
};
