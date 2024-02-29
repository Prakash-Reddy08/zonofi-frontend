import React, { useContext, useState } from 'react';
import {
  CFA_COMMERCE_APP_ROUTES,
  LinearGradientCard,
  ThemeContext,
} from '@zonofi/shared';
import { View } from 'react-native';
import { useLocation, useNavigate } from 'react-router-dom';
import { dispatch, updateHeaderVisible } from '@zonofi/seller-rtk-store';
import {
  BulkUploadCfa,
  BulkUploadCustomer,
  BulkUploadDivision,
  BulkUploadHeader,
  BulkUploadProduct,
  BulkUploadView,
} from '@zonofi/commerce-masters-stack';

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

  return (
    <LinearGradientCard
      colors={['#ECF0F5', '#ECF0F5']}
      cardStyle={{
        flex: 1,
        borderRadius: 4,
        overflow: 'hidden',
        height: '100%',
      }}
    >
      <BulkUploadHeader
        goBack={goBack}
        goBackText={`Bulk ${screen} Upload`}
        redirectToMapping={false}
      />
      <LinearGradientCard
        colors={['#ECF0F5', '#ECF0F5']}
        cardStyle={{
          flex: 1,
          borderRadius: 4,
          margin: 10,
          marginRight: 4,
          overflow: 'scroll',
        }}
      >
        {convertedData?.length === 0 ? (
          <BulkUploadView
            convertedData={convertedData}
            setParsedData={setConvertedData}
            screen={screen}
            setFileName={setFileName}
          />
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
        ) : null}
      </LinearGradientCard>
    </LinearGradientCard>
  );
};
