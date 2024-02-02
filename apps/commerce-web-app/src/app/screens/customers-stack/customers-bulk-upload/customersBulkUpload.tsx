import { BulkCustomerEdit, UploadHeader } from '@zonofi/commerce-masters-stack';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { dispatch, updateHeaderVisible } from '@zonofi/seller-rtk-store';
import {
  CFA_COMMERCE_APP_ROUTES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  ListInputItemOptions,
  ThemeContext,
} from '@zonofi/shared';
import { BulkUpload } from 'libs/commerce/masters-stack/src/lib/bulk-customers-upload/bulk-customers-upload';
import React, { useContext, useState } from 'react';
import { View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigate } from 'react-router-dom';

export const CustomersBulkUploadScreen = () => {
  const [pageNo, setPageNo] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [totalCount, setTotalCount] = useState(0);
  const [startRecord, setStartRecord] = useState(0);
  const [isCustomerDetailsDrawerOpen, setIsCustomerDetailsDrawerOpen] =
    useState(false);
  const [selectedId, setSelectedId] = useState('');
  const navigate = useNavigate();
  const [endRecord, setEndRecord] = useState(0);
  const [pageSize, setPageSize] = useState(20);
  const currentTheme = useContext(ThemeContext);
  const [redirectToMapping, setRedirectToMapping] = useState(false);

  const [convertedData, setConvertedData] = useState<any>([]);

  const { theme } = currentTheme;

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const goBack = () => {
    dispatch(updateHeaderVisible(true));
    navigate(CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST);
  };

  const setParsedData = (data: any) => {
    setConvertedData(data);
  };

  return (
    <>
      <UploadHeader
        goBack={goBack}
        goBackText={'Bulk Customer Upload'}
        redirectToMapping={redirectToMapping}
      />
      <View style={{ marginHorizontal: 10 }}>
        {convertedData?.length === 0 ? (
          <BulkUpload
            convertedData={convertedData}
            setParsedData={setParsedData}
          />
        ) : (
          <BulkCustomerEdit convertedData={convertedData} />
        )}
      </View>
    </>
  );
};
