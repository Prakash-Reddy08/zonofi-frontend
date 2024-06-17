import {
  checkRouteType,
  LinearGradientCard,
  LoadingSpinner,
  Strings,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import { PaymentInfoList } from '@zonofi/commerce-ledger-stack';
import _ from 'lodash';
import {
  getConfigByTableKey,
  getPrincipalWorkspaceDetails,
  getSelectedCustomerDetails,
  getWorkspaceId,
  PaymentInvoiceMap,
  useAppSelector,
  useLazyGetIndividualPaymentsQuery,
} from '@zonofi/seller-rtk-store';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  PaymentDetailsHeader,
  PaymentDetailsSummary,
} from '@zonofi/commerce-masters-stack';

import LinearGradient from 'react-native-linear-gradient';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { View } from 'react-native';
import { SwitchTabs } from '@zonofi/seller-design-system';

interface Division {
  name: string;
  id: string;
}

export const PaymentDetailsScreen: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const [fetch, response] = useLazyGetIndividualPaymentsQuery();
  const [divisions, setDivisions] = useState<Division[]>([])
  const [selectedTab, setSelectedTab] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();
  const goBackPath = location.pathname?.split('/').slice(0, -2).join('/');
  const params = useParams();
  const [sortDirection, setSortDirection] = useState('DESC');
  const paymentId = params.paymentId ?? '';
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const [selectedDivisionName, setSelectedDivisionName] = useState<string>();
  const [selectedDivisionIds, setSelectedDivisionIds] = useState<string[]>([
    'all',
  ]);
  const selectedCustomerDetails = useAppSelector(getSelectedCustomerDetails);
  const [filteredTransactionData, setFilteredTransactionData] = useState<
    PaymentInvoiceMap[]
  >([]);

  const columnConfig = useAppSelector(
    getConfigByTableKey('paymentTransaction')
  );
  const [sortBy, setSortBy] = useState('date');

  useEffect(() => {
    const payload = {
      paymentId: paymentId,
      includeSettlement: true,
      workspaceId:
        selectedCustomerDetails.id || principalWorkspaceDetails.customerId,
      sellerWorkspaceId: principalWorkspaceDetails?.sellerId,
    };
    const payloadData = !selectedDivisionIds?.includes('all')
      ? {
          ...payload,
          divisionIds: selectedDivisionIds ?? [],
        }
      : payload;
    fetch(payloadData);
  }, [selectedDivisionIds]);

  useEffect(() => {
    if (response?.isSuccess && response?.data) {
      setFilteredTransactionData(response?.data?.paymentInvoiceMap ?? []);
      const divisionData = response?.data?.paymentInvoiceMap?.filter((x) => !_.isUndefined(x?.invoice?.divisionName) && !_.isNull(x?.invoice?.divisionId))?.map((y) => ({
        name: y?.invoice?.divisionName,
        id: y?.invoice?.divisionId,
      }))

      if (divisionData?.length > 0) {
        divisionData?.unshift({ id: 'all', name: 'All Divisions' });
      }
      setDivisions(divisionData)
    }
  }, [response]);

  const checkSales =
    checkRouteType(principalWorkspaceDetails?.type) === 'sales';
  const userType = useGetLoggedInUserType();

  useEffect(() => {
    const sortedData = [...(response?.data?.paymentInvoiceMap ?? [])];

    const getKey = (sortKey: string) => {
      switch (sortKey) {
        case 'date':
          return ['invoice', 'invoiceDate'];
        case 'dueDate':
          return ['invoice', 'dueDate'];
        case 'invoiceAmount':
          return ['invoice', 'invoiceAmount'];
        case 'amountCleared':
          return ['amountCleared'];
        case 'totalSettled':
          return ['invoice', 'paidAmount'];
        case 'totalPending':
          return ['invoice', 'invoiceAmount', 'paidAmount'];
        case 'billingDocNo':
          return ['invoice', 'docNumber'];
        case 'division':
          return ['divisionName'];
        default:
          return [''];
      }
    };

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
      billingDocNo: (a, b) =>
        b?.invoice?.docNumber?.localeCompare(a?.invoice?.docNumber, undefined, {
          numeric: true,
        }),
      division: (a, b) =>
        b?.divisionName?.localeCompare(a?.divisionName, undefined, {
          numeric: false,
        }),
    };

    if (sortBy) {
      const sortedList: string[] = sortedData?.map((x) => {
        const keys = getKey(sortBy);
        if (keys?.length > 1) {
          if (sortBy === 'totalPending') {
            const val = x?.invoice?.invoiceAmount - x?.invoice?.paidAmount;
            return val;
          } else {
            return x[keys[0]][keys[1]] ?? '';
          }
        } else {
          return x[keys[0]] ?? '';
        }
      });

      const allValuesSame = (arr) => sortedList.every((v) => v === arr[0]);
      if (!allValuesSame(sortedList)) {
        sortedData.sort(sortFunctions[sortBy]);
        if (sortDirection === 'DESC') {
          sortedData.reverse();
        }
        setFilteredTransactionData(sortedData);
      }

    }

  }, [sortBy, sortDirection]);

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1, paddingBottom: '0.2%' }}
    >
      <View style={{ marginHorizontal: 10 }}>
        <PaymentDetailsHeader
          title={Strings.PAYMENT_DETAIL}
          goBack={() => {
            navigate(goBackPath, { state: location.state });
          }}
          totalRecords={response?.data?.paymentInvoiceMap?.length ?? 0}
        />

        <PaymentDetailsSummary paymentDetails={response?.data} />
      </View>
      <View
        style={{
          height: 50,
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: theme.menu.background,
          maxWidth: '110vw',
          paddingVertical: 5,
          marginTop: 10,
          marginHorizontal: 10,
          paddingHorizontal: 10,
        }}
      >
        <SwitchTabs
          tabs={[selectedDivisionName ? selectedDivisionName : 'All Divisions']}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          dropDownTabs={[
            selectedDivisionName ? selectedDivisionName : 'All Divisions',
          ]}
          listItemsData={{
            selectedIds: selectedDivisionIds,
            setSelectedId: (id: string) => {
              if (id === 'all') {
                setSelectedDivisionIds(['all']);
              } else {
                if (selectedDivisionIds?.includes(id)) {
                  setSelectedDivisionIds(
                    selectedDivisionIds?.filter((x) => x !== id && x !== 'all')
                  );
                } else {
                  setSelectedDivisionIds(
                    [...selectedDivisionIds, id]?.filter((x) => x !== 'all')
                  );
                }
              }

              setSelectedDivisionName(
                divisions?.find(
                  (x: { id: string }) => x?.id === id
                ).name
              );
            },
            listItems: divisions,
          }}
        />
      </View>
      <LinearGradientCard
        cardStyle={{
          flex: 1,
          justifyContent: 'space-between',
          // width: '99%',
          height: '98%',
          borderRadius: 10,
          marginHorizontal: 10,
        }}
      >
        {response?.isLoading ? (
          <LoadingSpinner size={'large'} />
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
