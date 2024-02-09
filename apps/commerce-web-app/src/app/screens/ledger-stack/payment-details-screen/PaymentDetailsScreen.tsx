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
import { PaymentDetailsHeader } from '@zonofi/commerce-masters-stack';
import { Header } from '@zonofi/commerce-design-system';
import { ROUTES } from '../../../navigation';
import LinearGradient from 'react-native-linear-gradient';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

export const PaymentDetailsScreen: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const [fetch, response] = useLazyGetIndividualPaymentsQuery();
  const navigate = useNavigate();
  const location = useLocation();
  const goBackPath = location.pathname?.split('/').slice(0, -2).join('/');
  const params = useParams();
  const paymentId = params.paymentId ?? '';
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );

  useEffect(() => {
    fetch({
      paymentId: paymentId,
      includeSettlement: true,
      workspaceId: principalWorkspaceDetails.customerId,
      sellerWorkspaceId: principalWorkspaceDetails?.sellerId,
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
        <PaymentDetailsHeader
          title={response?.data?.paymentRefCode}
          goBack={() => {
            navigate(goBackPath, { state: location.state });
          }}
          totalRecords={response?.data?.paymentInvoiceMap?.length ?? 0}
        />
        {/* Strings.PAYMENT_DETAIL */}
        
        {response?.isLoading ? (
          <LoadingSpinner size={'large'} />
        ) : (
          <PaymentInfoList data={response?.data?.paymentInvoiceMap} />
        )}
      </LinearGradientCard>
    </LinearGradient>
  );
};
