import {
  checkRouteType,
  LinearGradientCard,
  LoadingSpinner,
  Strings,
} from '@zonofi/shared';
import React, { useEffect } from 'react';
import { PaymentInfoList } from '@zonofi/commerce-ledger-stack';
import _ from 'lodash';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyGetIndividualPaymentsQuery,
} from '@zonofi/seller-rtk-store';

import { useNavigation, useRoute } from '@react-navigation/native';
import { Header } from '@zonofi/commerce-design-system';

export const PaymentDetailsScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const paymentId = route?.params?.['paymentId'];
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );

  const [fetch, response] = useLazyGetIndividualPaymentsQuery();

  useEffect(() => {
    fetch({
      paymentId: paymentId,
      includeSettlement: true,
    });
  }, []);

  const checkSales =
    checkRouteType(principalWorkspaceDetails?.type) === 'sales';

  return (
    <LinearGradientCard
      cardStyle={{ flex: 1, justifyContent: 'space-between' }}
    >
      <Header
        title={Strings.PAYMENT_DETAIL}
        navBack={() =>
          {navigation.reset({
            // @ts-ignore
            routes: [{ name: principalWorkspaceDetails?.type }],
          });
          //@ts-ignore
          navigation.navigate(checkSales
            ? 'ledgers'
            : 'ledger')
        }}
        totalRecords={response?.data?.paymentInvoiceMap?.length ?? 0}
        allowDateFilter={false}
        allowFilter={false}
        allowSearch={false}
        allowPagination={false}
      />
      {response?.isLoading ? (
        <LoadingSpinner size={'large'} />
      ) : (
        <PaymentInfoList data={response?.data?.paymentInvoiceMap} />
      )}
    </LinearGradientCard>
  );
};
