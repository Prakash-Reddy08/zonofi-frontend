/* eslint-disable-next-line */
import React, { useContext, useMemo, useState } from 'react';
import { View, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { ThemeContext, ALL_ROUTES } from '@zonofi/shared';
import {
  Invoice,
  CustomerInviteResponse,
  useAppSelector,
  getConfigByTableKey,
  getWorkspaceId,
  useLazyGetInvoiceDetailsQuery,
  useLazyGetCustomerInviteDetailsQuery,
  getWorkspace,
  getLinkedWorkspaces,
  getSelectedPrincipalAccount,
  useDownloadOrderInvoiceMutation,
} from '@zonofi/seller-rtk-store';
import { Loaders } from './invoiceDetailsDrawer';
import { InvoicesDetailsList } from './invoicesDetailsList';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { OrderDetailsHeader } from './invoicesDetailsHeader';
import { InvoiceDetailsSummary } from './invoiceDetailsSummary';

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



  console.log()
  const workspaceId = useAppSelector(getWorkspaceId);
  const [searchParams] = useSearchParams();
  const loggedInUserType = useGetLoggedInUserType();
  const workspaceData = useAppSelector(getWorkspace);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const linkedWorkspace = useAppSelector(getLinkedWorkspaces)?.find(
    (x) => x.id === selectedPrincipal?.id
  );
  const [sortDirection, setSortDirection] = useState('DESC');
  const principalWorkspaceId = ['principal', 'cfa'].includes(loggedInUserType)
    ? workspaceData?.id
    : linkedWorkspace?.principalWorkspaceId;
  const invoiceId = searchParams.get('id') ?? '';

  const [download, downloadResponse] = useDownloadOrderInvoiceMutation();

  const getData = () => {
    const inviteId = searchParams.get('inviteId');
    getPaymentInvoiceById({
      workspaceId: principalWorkspaceId,
      inviteId: invoiceId,
    });
    getInviteDetails({ inviteId });
  };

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

  const onDownload = () =>
    download({
      workspaceId: principalWorkspaceId,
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

  const navigateDetailPage = () => {};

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
      <OrderDetailsHeader
        value={response?.data?.docNumber}
        goBack={() => {
          if (loggedInUserType === 'distributor') {
            ALL_ROUTES.INVOICES_LIST_COMMERCE.method('Invoices');
          } else {
            navigate(`${ALL_ROUTES.INVOICES_LIST_CFA}`);
          }
        }}
        status={response?.data?.invoiceStatus}
        onDownload={onDownload}
        isDownloading={isDownLoading}
        isPaidInvoice={false}
        paymentStatus={''}
      />
      <InvoiceDetailsSummary
        invoiceDetails={response?.data}
        paymentData={inviteResponse?.data}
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
          margin: 10,
          marginTop: 8,
          borderRadius: 4,
        }}
      >
        <View style={{ height: '7%', flexDirection: 'row', alignItems: 'center' }}>
          <Text
            style={{
              fontSize: 24,
              color: theme.enableEdit ? '#9295A5' : theme.text.primary,
              fontFamily: theme.fontConfig.bold.fontFamily,
              marginLeft: 10,
            }}
          >
            Payment History
          </Text>
        </View>
        <InvoicesDetailsList
          columnConfig={columnConfig}
          paymentsList={response?.data?.payments ?? []}
          sortDirection={sortDirection}
          setSortDirection={setSortDirection}
          setSortBy={setSortBy}
          handleNavigate={navigateDetailPage}
          handleDownload={() => {}}
          loaders={undefined}
        />
      </LinearGradient>
    </LinearGradient>
  );
};
