/* eslint-disable-next-line */
import React, { useContext, useEffect, useMemo, useState } from 'react';
import { View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  ThemeContext,
  ALL_ROUTES,
  LinearGradientCard,
  TableSkeleton,
} from '@zonofi/shared';
import {
  useAppSelector,
  getConfigByTableKey,
  useLazyGetInvoiceDetailsQuery,
  useLazyGetCustomerInviteDetailsQuery,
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

import { CustomHeader } from '@zonofi/seller-design-system';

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

  React.useEffect(() => {
    if (searchParams.get('id')) {
      getData();
    }
  }, [searchParams]);

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1, marginHorizontal: 10, height: '100%' }}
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
      />
      <InvoiceDetailsSummary
        invoiceDetails={response?.data}
        paymentData={inviteResponse?.data}
        isLoading={response?.isLoading || inviteResponse?.isLoading}
      />
      <LinearGradientCard
        cardStyle={{
          flex: 1,
          borderRadius: 4,
        }}
      >
        <View style={{ paddingLeft: 18, paddingRight: 12, marginVertical: 8 }}>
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
        {response?.isLoading ? (
          <View
            // @ts-ignore
            style={{ height: '72vh' }}
          >
            <TableSkeleton columnCount={5} />
          </View>
        ) : (
          <View style={{ zIndex: 0, flex: 1 }}>
            <InvoiceDetailsList
              columnConfig={columnConfig}
              invoiceLineData={invoiceLines}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
              setSortBy={setSortBy}
              invoiceId={response?.data?.id ?? ''}
            />
          </View>
        )}
      </LinearGradientCard>
    </LinearGradient>
  );
};
