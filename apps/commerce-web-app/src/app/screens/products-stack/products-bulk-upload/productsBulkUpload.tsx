import { Alert, AlertTitle } from '@mui/material';
import {
  BulkCustomerEdit,
  MessageModal,
  UploadHeader,
} from '@zonofi/commerce-masters-stack';
import {
  dispatch,
  getWorkspace,
  updateHeaderVisible,
  useAppSelector,
  usePostProductsUploadMutation,
} from '@zonofi/seller-rtk-store';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import {
  AlertMessage,
  CFA_COMMERCE_APP_ROUTES,
  ThemeContext,
} from '@zonofi/shared';
import { BulkUpload } from 'libs/commerce/masters-stack/src/lib/bulk-customers-upload/bulk-customers-upload';
import React, { useContext, useEffect, useState } from 'react';
import { Text } from 'react-native';
import { View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { useLocation, useNavigate } from 'react-router-dom';

export const ProductsBulkUploadScreen = () => {
  const navigate = useNavigate();

  const [redirectToMapping, setRedirectToMapping] = useState(false);
  const [successModal, setSuccessModal] = useState(false);
  const [errorModal, setErrorModal] = useState(false);

  const [convertedData, setConvertedData] = useState<any>([]);

  const location = useLocation();

  const [postProducts, Response] = usePostProductsUploadMutation();

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const workspaceDetails = useAppSelector(getWorkspace);
  const loggedInUserType = useGetLoggedInUserType();
  const companyName = ['principal', 'cfa'].includes(loggedInUserType)
    ? workspaceDetails?.businessDetails?.legalName
    : workspaceDetails?.spaceName;

  const setParsedData = (data: any) => {
    setConvertedData(data);
  };

  const screen = location?.pathname?.includes('customer')
    ? 'Customers'
    : location?.pathname?.includes('product')
    ? 'Products'
    : location?.pathname?.includes('head/divisions')
    ? 'Head Divisions'
    : location?.pathname?.includes('divisions')
    ? 'Divisions'
    : location?.pathname?.includes('schemes')
    ? 'Schemes'
    : location?.pathname?.includes('cfa')
    ? 'Cfas'
    : '';

  const goBack = () => {
    dispatch(updateHeaderVisible(true));
    if (screen === 'Products') {
      navigate(CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST);
    } else if (screen === 'Head Divisions') {
      navigate(CFA_COMMERCE_APP_ROUTES.DIVISIONS_LIST);
    } else if (screen === 'Divisions') {
      navigate(CFA_COMMERCE_APP_ROUTES.DIVISIONS_LIST);
    } else if (screen === 'Schemes') {
      navigate(CFA_COMMERCE_APP_ROUTES.SCHEMES_LIST);
    } else if (screen === 'Cfas') {
      navigate(CFA_COMMERCE_APP_ROUTES.CFA_LIST);
    } else if (screen === 'Customers') {
      navigate(CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST);
    }
  };

  const onSubmit = (data) => {
    // const schemeQunatity =
    //   data?.length > 0 ? Object.keys(data?.[0])?.includes('batchNo') : false;
    // const payload = {
    //   entity:
    //     screen === 'Products'
    //       ? 'PRODUCT_MASTER'
    //       : screen === 'Head Divisions'
    //       ? 'HEADER_DIVISION_MASTER'
    //       : screen === 'Divisions'
    //       ? 'DIVISION_MASTER'
    //       : screen === 'Schemes' && schemeQunatity
    //       ? 'SCHEME_QUANTITY_MASTER'
    //       : screen === 'Schemes'
    //       ? 'SCHEME_PERCENTAGE_MASTER'
    //       : screen === 'Cfas'
    //       ? 'CFA_MASTER'
    //       : 'CUSTOMER_MASTER',
    //   records: data?.length > 0 ? data : [],
    //   companyCode: companyName,
    //   workspaceId: workspaceDetails?.businessDetails?.id,
    // };
    // postProducts(payload);
  };

  useEffect(() => {
    if (Response?.isSuccess) {
      setSuccessModal(true);
    } else if (Response?.isError) {
      setErrorModal(true);
    }
  }, [Response]);

  return (
    <>
      <UploadHeader
        goBack={goBack}
        goBackText={`Bulk ${screen} Upload`}
        redirectToMapping={redirectToMapping}
      />
      <View style={{ marginHorizontal: 10 }}>
        {convertedData?.length === 0 ? (
          <BulkUpload
            convertedData={convertedData}
            setParsedData={setParsedData}
            screen={screen}
            onSubmit={onSubmit}
          />
        ) : screen === 'Customers' ? (
          <BulkCustomerEdit convertedData={convertedData} />
        ) : (
          <View>s</View>
        )}
      </View>
      <MessageModal
        singleButton={true}
        open={successModal}
        gradient
        warningText={`${Response?.data?.records?.length} ${screen} Added`}
        warningMessage={
          <Text
            style={[
              {
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              },
            ]}
          >{`We’ve added ${Response?.data?.records?.length} ${screen} successfully.`}</Text>
        }
        buttonText={'Done'}
        onClose={() => setSuccessModal(false)}
        deleteHandler={() => {
          setSuccessModal(false);
          goBack();
        }}
      />
      <MessageModal
        singleButton={true}
        open={errorModal}
        icon={'info'}
        gradient
        warningText={`Failed to upload ${screen}`}
        warningMessage={
          <Text
            style={[
              {
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              },
            ]}
          >{`Please try again`}</Text>
        }
        onClose={() => setErrorModal(false)}
        deleteHandler={() => setErrorModal(false)}
      />
    </>
  );
};
