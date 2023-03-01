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
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Header } from '@zonofi/commerce-design-system';
import { ROUTES } from '../../../navigation';

export const PaymentDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const paymentId = searchParams.get('paymentId');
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
          navigate(
            checkSales
              ? `${ROUTES.SALES_LEDGER_SCREEN}`
              : `${ROUTES.PRINCIPAL_LEDGER_SCREEN}`
          )
        }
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
