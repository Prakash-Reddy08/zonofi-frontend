import React, { useContext, useEffect } from 'react';
import {
  LinearGradientCard,
  LoadingSpinner,
  ThemeContext,
} from '@zonofi/shared';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  dispatch,
  updateHeaderVisible,
  useLazyGetPoOrderDetailsQuery,
} from '@zonofi/seller-rtk-store';
import { ROUTES } from '../../../navigation';
import { useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import { CustomHeader } from '@zonofi/commerce-design-system';
import LinearGradient from 'react-native-linear-gradient';
import {
  DetailsHeader,
  PoOrderDetailsList,
  PoOrderDetailsSummary,
} from '@zonofi/commerce-masters-stack';

export const PoOrderDetailsScreen: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const selectedTab = location.state && location.state.selectedTab
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const workspaceId = principalWorkspaceDetails?.sellerId;

  const [fetch, response] = useLazyGetPoOrderDetailsQuery();
  const orderId = searchParams.get('oid');

  const goBack = () => {
    dispatch(updateHeaderVisible(true));
    navigate(ROUTES.PRINCIPAL_ORDER_LIST, { state: { selectedTab: selectedTab } });
  };
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  useEffect(() => {
    if (workspaceId && orderId) {
      fetch({
        workspaceId: workspaceId,
        params: {
          pofileId: orderId,
        },
      });
    }
  }, [workspaceId, orderId]);

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1, paddingBottom: '0.2%' }}
    >
      <DetailsHeader
        value={response?.data?.poNumber ?? '-'}
        goBack={goBack}
        isCfaView={false}
      />
      <PoOrderDetailsSummary data={response?.data} />
      <LinearGradientCard
        cardStyle={{
          flex: 1,
          width: '99%',
          height: '98%',
          borderRadius: 4,
          marginHorizontal: 10,
          marginBottom: 10,
        }}
      >
        {response.isLoading ? (
          <LoadingSpinner size={'large'} />
        ) : (
          <>
            <CustomHeader
              heading={{ text: 'Purchase Order Details' }}
              left={['heading']}
              right={[]}
            />
            <PoOrderDetailsList data={response?.data?.lines ?? []} />
          </>
        )}
      </LinearGradientCard>
    </LinearGradient>
  );
};

export default PoOrderDetailsScreen;
