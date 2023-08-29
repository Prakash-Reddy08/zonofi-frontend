import {
  ALL_ROUTES,
  ALL_ROUTES_VARIABLES,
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
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { Header } from '@zonofi/commerce-design-system';
import { ROUTES } from '../../../navigation';
import LinearGradient from 'react-native-linear-gradient';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

export const PaymentDetailsScreen: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const [fetch, response] = useLazyGetIndividualPaymentsQuery();
  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams();
  const paymentId = params.paymentId ?? '';
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );

  useEffect(() => {
    fetch({
      paymentId: paymentId,
      includeSettlement: true,
    });
  }, []);

  const checkSales =
    checkRouteType(principalWorkspaceDetails?.type) === 'sales';
  const userType = useGetLoggedInUserType();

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
          navBack={() => {
            if (userType !== 'cfa') {
              navigate(
                ALL_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(
                  principalWorkspaceDetails.spaceName
                ) + ALL_ROUTES.LEDGERS_LIST, {
                  state: location.state
                }
              );
            } else {
              navigate(ROUTES.CFA_LEDGER_SCREEN);
            }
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
    </LinearGradient>
  );
};
