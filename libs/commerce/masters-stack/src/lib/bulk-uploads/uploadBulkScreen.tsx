import { Alert, AlertTitle } from '@mui/material';
import {
  BulkCfas,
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
import { AnyCnameRecord } from 'dns';
import { BulkUpload } from 'libs/commerce/masters-stack/src/lib/bulk-customers-upload/bulk-customers-upload';
import React, { useContext, useEffect, useState } from 'react';
import { Text } from 'react-native';
import { View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { useLocation, useNavigate } from 'react-router-dom';
import BulkUploadView from './bulk-upload-view';
import { BulkDivisions } from './bulk-division-upload';

export const BulkUploadScreen = () => {
  const navigate = useNavigate();

  const [redirectToMapping, setRedirectToMapping] = useState(false);
  const [successModal, setSuccessModal] = useState(false);
  const [errorModal, setErrorModal] = useState(false);
  const [fileName, setFileName] = useState('');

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
          <BulkUploadView
            convertedData={convertedData}
            setParsedData={setParsedData}
            screen={screen}
            setFileName={setFileName}
          />
        ) : screen === 'Cfas' ? (
          <BulkCfas convertedData={convertedData} fileName={fileName} />
        ) : screen === 'Divisions' ? (
          <BulkDivisions
            convertedData={convertedData}
            fileName={fileName}
            screen={screen}
          />
        ) : screen === 'Head Divisions' ? (
          <BulkDivisions
            convertedData={convertedData}
            fileName={fileName}
            screen={screen}
          />
        ) : null}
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
