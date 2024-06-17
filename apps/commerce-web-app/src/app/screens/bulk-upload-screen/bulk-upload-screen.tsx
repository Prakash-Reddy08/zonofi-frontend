import React, { useContext, useState } from 'react';
import { CFA_COMMERCE_APP_ROUTES, ThemeContext } from '@zonofi/shared';
import { View } from 'react-native';
import { useLocation, useNavigate } from 'react-router-dom';
import { dispatch, updateHeaderVisible } from '@zonofi/seller-rtk-store';
import {
  BulkUploadCfa,
  BulkUploadCustomer,
  BulkUploadDivision,
  BulkUploadHeader,
  BulkUploadLedger,
  BulkUploadProduct,
  BulkUploadView,
} from '@zonofi/commerce-bulk-upload-stack';

export const BulkUploadScreen: React.FC<any> = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const navigate = useNavigate();
  const location = useLocation();

  const [fileName, setFileName] = useState('');
  const [convertedData, setConvertedData] = useState<any>([]);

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
    : location?.pathname?.includes('ledger')
    ? 'Ledger'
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
    } else if (screen === 'Ledger') {
      navigate(CFA_COMMERCE_APP_ROUTES.LEDGERS_CUSTOMERS_LIST);
    }
  };

  return (
    <>
      <BulkUploadHeader
        goBack={goBack}
        goBackText={`Bulk ${screen} Upload`}
        redirectToMapping={false}
      />
      <View style={{ marginHorizontal: 10, marginBottom: 10, flex: 1 }}>
        {convertedData?.length === 0 ? (
          <View
            // @ts-ignore
            style={{
              height: '100%',
              marginTop: 10,
              maxHeight: '85vh',
              overflow: 'scroll',
            }}
          >
            <BulkUploadView
              convertedData={convertedData}
              setParsedData={setConvertedData}
              screen={screen}
              setFileName={setFileName}
            />
          </View>
        ) : screen === 'Cfas' ? (
          <BulkUploadCfa convertedData={convertedData} fileName={fileName} />
        ) : screen === 'Divisions' ? (
          <BulkUploadDivision
            convertedData={convertedData}
            fileName={fileName}
            screen={screen}
          />
        ) : screen === 'Head Divisions' ? (
          <BulkUploadDivision
            convertedData={convertedData}
            fileName={fileName}
            screen={screen}
          />
        ) : screen === 'Products' ? (
          <BulkUploadProduct
            convertedData={convertedData}
            fileName={fileName}
          />
        ) : screen === 'Customers' ? (
          <BulkUploadCustomer
            convertedData={convertedData}
            fileName={fileName}
            screen={screen}
          />
        ) : screen === 'Ledger' ? (
          <BulkUploadLedger
            convertedData={convertedData}
            fileName={fileName}
            screen={screen}
          />
        ) : null}
      </View>
    </>
  );
};
