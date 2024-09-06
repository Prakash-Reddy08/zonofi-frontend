import {
  checkRouteType,
  LinearGradientCard,
  LoadingSpinner,
  Strings,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import { PaymentInfoList } from '@zonofi/commerce-ledger-stack';
import _ from 'lodash';
import {
  getConfigByTableKey,
  getPrincipalWorkspaceDetails,
  getSelectedCustomerDetails,
  useGetLoggedInUserType,
  PaymentInvoiceMap,
  useAppSelector,
  useLazyGetIndividualPaymentsQuery,
} from '@zonofi/seller-rtk-store';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  PaymentDetailsHeader,
  PaymentDetailsSummary,
} from '@zonofi/commerce-payments-stack';

import LinearGradient from 'react-native-linear-gradient';
import { View } from 'react-native';
import { EmptyView } from '@zonofi/commerce-design-system';
import { SVGS } from '@zonofi/seller-components';

export const PaymentDetailsScreen: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const [fetch, response] = useLazyGetIndividualPaymentsQuery();

  const navigate = useNavigate();
  const location = useLocation();
  const goBackPath =
    location?.state?.pathName ??
    location.pathname?.split('/').slice(0, -2).join('/');
  const params = useParams();
  const [sortDirection, setSortDirection] = useState('DESC');
  const paymentId = params.paymentId ?? location?.state?.paymentId;
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const selectedCustomerDetails = useAppSelector(getSelectedCustomerDetails);
  const [filteredTransactionData, setFilteredTransactionData] = useState<
    PaymentInvoiceMap[]
  >([]);
  const columnConfig = useAppSelector(
    getConfigByTableKey('paymentTransaction')
  );
  const [sortBy, setSortBy] = useState('date');

  useEffect(() => {
    if (paymentId && principalWorkspaceDetails?.sellerId)
      fetch({
        paymentId: paymentId,
        includeSettlement: true,
        workspaceId:
          selectedCustomerDetails.id || principalWorkspaceDetails.customerId,
        sellerWorkspaceId: principalWorkspaceDetails?.sellerId,
      });
  }, [paymentId, principalWorkspaceDetails?.sellerId]);

  useEffect(() => {
    if (response?.isSuccess && response?.data) {
      setFilteredTransactionData(response?.data?.paymentInvoiceMap ?? []);
    }
  }, [response]);

  const checkSales =
    checkRouteType(principalWorkspaceDetails?.type) === 'sales';
  const userType = useGetLoggedInUserType();

  useEffect(() => {
    const sortedData = [...(response?.data?.paymentInvoiceMap ?? [])];
    const sortFunctions = {
      date: (a, b) =>
        new Date(b.invoice?.invoiceDate)?.getTime() -
        new Date(a.invoice?.invoiceDate)?.getTime(),
      dueDate: (a, b) =>
        new Date(b.invoice?.dueDate)?.getTime() -
        new Date(a.invoice?.dueDate)?.getTime(),
      invoiceAmount: (a, b) =>
        b.invoice?.invoiceAmount - a.invoice?.invoiceAmount,
      amountCleared: (a, b) => b.amountCleared - a.amountCleared,
      totalSettled: (a, b) => b.invoice?.paidAmount - a.invoice?.paidAmount,
      totalPending: (a, b) => {
        const pendingA = a.invoice?.invoiceAmount - a.invoice?.paidAmount;
        const pendingB = b.invoice?.invoiceAmount - b.invoice?.paidAmount;
        return pendingB - pendingA;
      },
    };

    if (sortBy) {
      sortedData.sort(sortFunctions[sortBy]);
      if (sortDirection === 'DESC') {
        sortedData.reverse();
      }
    }

    setFilteredTransactionData(sortedData);
  }, [sortBy]);

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1, margin: 8 }}
    >
      <PaymentDetailsHeader
        title={Strings.PAYMENT_DETAIL}
        goBack={() => {
          navigate(goBackPath, { state: location.state });
        }}
        status={
          location?.state?.paymentId ? response?.data?.status ?? '' : undefined
        }
        totalRecords={String(response?.data?.paymentInvoiceMap?.length) ?? '0'}
      />
      <PaymentDetailsSummary paymentDetails={response?.data} />

      <LinearGradientCard
        cardStyle={{
          flex: 1,
          borderRadius: 4,
          zIndex: -1,
          marginTop: 8,
        }}
      >
        {response?.isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : filteredTransactionData?.length === 0 ? (
          <EmptyView
            image={SVGS.InvoiceDoc}
            header={'No invoices available.'}
            subHeader={''}
            minHeight="0"
          />
        ) : (
          <PaymentInfoList
            data={filteredTransactionData}
            setSortBy={setSortBy}
            sortDirection={sortDirection}
            setSortDirection={setSortDirection}
            columnConfig={columnConfig}
          />
        )}
      </LinearGradientCard>
    </LinearGradient>
  );
};
