import {
  checkRouteType,
  LinearGradientCard,
  LoadingSpinner,
  Strings,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext, useEffect } from 'react';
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
import LinearGradient from 'react-native-linear-gradient';

export const PaymentDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const paymentId = searchParams.get('paymentId');
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );

  const [fetch, response] = useLazyGetIndividualPaymentsQuery();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  useEffect(() => {
    fetch({
      paymentId: paymentId,
      includeSettlement: true,
    });
  }, []);

  const checkSales =
    checkRouteType(principalWorkspaceDetails?.type) === 'sales';

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1, paddingBottom: '0.2%' }}
    >
      <LinearGradientCard
        cardStyle={{
          flex: 1,
          justifyContent: 'space-between',
          width: '99%',
          height: '98%',
          borderRadius: 10,
          marginHorizontal: 10,
          marginTop: checkSales ? 20 : 10,
        }}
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
    </LinearGradient>
  );
};
