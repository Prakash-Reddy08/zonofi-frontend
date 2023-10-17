/* eslint-disable-next-line */
import React, { useContext, useEffect, useMemo, useState } from 'react';
import { View, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { ThemeContext, ALL_ROUTES } from '@zonofi/shared';
import {
  useAppSelector,
  getConfigByTableKey,
  useLazyGetInvoiceDetailsQuery,
  useLazyGetCustomerInviteDetailsQuery,
  useDownloadOrderInvoiceMutation,
  dispatch,
  updateColumnToggleState,
  getPrincipalWorkspaceDetails,
  InvoiceLine,
} from '@zonofi/seller-rtk-store';
import {
  InvoiceDetailsList,
  InvoiceDetailsHeader,
  InvoiceDetailsSummary,
} from '@zonofi/commerce-masters-stack';

import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

import {
  CustomHeader,
  AppliedSmartFilterView,
} from '@zonofi/seller-design-system';

export interface InvoiceDetailsProps {}

export const InvoiceDetailsScreen: React.FC<InvoiceDetailsProps> = () => {
  const columnConfig = useAppSelector(getConfigByTableKey('invoiceDetails'));
  const [getPaymentInvoiceById, response] = useLazyGetInvoiceDetailsQuery();
  const [getInviteDetails, inviteResponse] =
    useLazyGetCustomerInviteDetailsQuery();
  const [sortBy, setSortBy] = useState('invoiceDate');
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const navigate = useNavigate();
  const [invoiceLines, setInvoiceLines] = useState<InvoiceLine[]>([]);

  const [searchParams] = useSearchParams();
  const loggedInUserType = useGetLoggedInUserType();
  const location = useLocation();

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [sortDirection, setSortDirection] = useState('DESC');
  const invoiceId = searchParams.get('id') ?? '';

  const [download, downloadResponse] = useDownloadOrderInvoiceMutation();

  const getData = () => {
    const inviteId = searchParams.get('inviteId');
    getPaymentInvoiceById({
      workspaceId: selectedPrincipal.sellerId,
      inviteId: invoiceId,
    });
    getInviteDetails({ inviteId });
  };

  const additionalColumns = Object.keys(columnConfig)
    .filter((key) => columnConfig[key].isAdditional)
    .map((filteredKey) => ({ ...columnConfig[filteredKey], key: filteredKey }));

  React.useEffect(() => {
    if (downloadResponse?.isSuccess) {
      const blob = new Blob([downloadResponse?.data], { type: 'text/csv' });
      const filename = `${response?.data?.docNumber}.csv`;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
    }
  }, [downloadResponse]);

  const isDownLoading = useMemo(
    () => downloadResponse.isLoading,
    [downloadResponse]
  );

  const getSortingList = (sortBy) => {
    let sortList;
    if (sortDirection === 'DESC') {
      sortList = invoiceLines.slice().sort((a, b) => b[sortBy] - a[sortBy]);
    } else {
      sortList = invoiceLines.slice().sort((a, b) => a[sortBy] - b[sortBy]);
    }
    setInvoiceLines(sortList);
  };

  useEffect(() => {
    getSortingList(sortBy);
  }, [sortBy, sortDirection]);

  useEffect(() => {
    if (response?.data && response?.isSuccess)
      setInvoiceLines(response?.data?.lines);
  }, [response]);

  const onDownload = () =>
    download({
      workspaceId: selectedPrincipal.sellerId,
      body: {
        invoiceIds: [invoiceId],
        downloadType: 'IL',
        downloadFormat: 'text/csv',
        startDate: '',
        endDate: '',
      },
    });

  React.useEffect(() => {
    if (searchParams.get('id')) {
      getData();
    }
  }, [searchParams]);


  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        width: '100%',
        overflow: 'hidden',
        height: '100%',
      }}
    >
      <InvoiceDetailsHeader
        title={response?.data?.docNumber}
        goBack={() => {
          if (loggedInUserType === 'distributor') {
            navigate(
              ALL_ROUTES.INVOICES_LIST_COMMERCE.method(
                selectedPrincipal?.spaceName
              ),
              {
                state: location.state,
              }
            );
          } else {
            navigate(`${ALL_ROUTES.INVOICES_LIST_CFA}`, {
              state: location.state,
            });
          }
        }}
        status={response?.data?.invoiceStatus}
        onDownload={onDownload}
        isDownloading={isDownLoading}
      />
      <InvoiceDetailsSummary
        invoiceDetails={response?.data}
        paymentData={inviteResponse?.data}
        isLoading={response?.isLoading || inviteResponse?.isLoading}
      />
      <LinearGradient
        colors={[
          theme.table.linearGradient.primary,
          theme.table.linearGradient.secondary,
        ]}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 1.0, x: 0.0 }}
        style={{
          height: '100%',
          marginHorizontal: 10,
          borderRadius: 4,
        }}
      >
        <View style={{ height: '7%', marginTop: 7, paddingHorizontal: 20 }}>
          <CustomHeader
            left={['heading']}
            right={['columns']}
            heading={{ text: 'Invoiced Items' }}
            columnsFilter={{
              columns: additionalColumns,
              setColumns: (val) => {
                dispatch(
                  updateColumnToggleState({
                    key: 'invoiceDetails',
                    toggleColumn: val.key,
                  })
                );
              },
            }}
          />
        </View>
        {/* <AppliedSmartFilterView /> */}
        <InvoiceDetailsList
          columnConfig={columnConfig}
          invoiceLineData={invoiceLines}
          sortDirection={sortDirection}
          setSortDirection={setSortDirection}
          setSortBy={setSortBy}
          paymentData={inviteResponse?.data}
          handleDownload={onDownload}
          isDownloading={isDownLoading}
          invoiceId={response?.data?.id ?? ''}
        />
      </LinearGradient>
    </LinearGradient>
  );
};
