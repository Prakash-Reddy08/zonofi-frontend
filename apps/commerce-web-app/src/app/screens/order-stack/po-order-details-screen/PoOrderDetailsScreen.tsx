import React, { useContext } from 'react';
import {
  getCurrentFinancialYearDates,
  LinearGradientCard,
  LoadingSpinner,
  ThemeContext,
} from '@zonofi/shared';
import {
  getToken,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyGetOrderDetailQuery,
  useLazyGetFulfillmentLocationsQuery,
  useLazyGetPrincipalLedgerBalanceQuery,
  dispatch,
  updateHeaderVisible,
} from '@zonofi/seller-rtk-store';
import { ROUTES } from '../../../navigation';
import { useNavigate, useSearchParams } from 'react-router-dom';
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
  const [fetchLocation] = useLazyGetFulfillmentLocationsQuery();
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const workspaceId = principalWorkspaceDetails?.sellerId;
  const inviteId = principalWorkspaceDetails?.inviteId;
  const tokenValue = useAppSelector(getToken);
  const [fetch, response] = useLazyGetOrderDetailQuery();
  const [fetchPrincipalLedger, principalLedgerResponse] =
    useLazyGetPrincipalLedgerBalanceQuery();
  const orderId = parseInt(searchParams.get('oid'));
  const goBack = () => {
    dispatch(updateHeaderVisible(true));
    navigate(ROUTES.PRINCIPAL_ORDER_LIST);
  };
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  React.useEffect(() => {
    fetchLocation({
      principalWorkspaceId: workspaceId,
      inviteId: inviteId,
    });
  }, [workspaceId, inviteId]);

  React.useEffect(() => {
    fetchPrincipalLedger({
      workspaceId: principalWorkspaceDetails?.customerId,
      params: {
        partyWorkspaceId: principalWorkspaceDetails?.id,
        fromDate: getCurrentFinancialYearDates().fiscalStart,
        toDate: getCurrentFinancialYearDates().fiscalEnd,
      },
    });
  }, [principalWorkspaceDetails]);

  React.useEffect(() => {
    if (workspaceId && orderId && tokenValue) {
      fetch({
        workspaceId: workspaceId,
        orderId: orderId,
      });
    }
  }, [workspaceId, tokenValue]);

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1, paddingBottom: '0.2%' }}
    >
      <DetailsHeader value={'TNQ9Y6M2NK'} goBack={goBack} />
      <PoOrderDetailsSummary />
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
              heading={'Purchase Order Details'}
              includeFilter={true}
              includePagination={true}
              includeSearch={true}
              startRecord={0}
              endRecord={0}
              totalRecords={0}
              pageNo={1}
              lastPage={1}
              listInputItemOptions={[]}
              searchText={''}
              isShowSearchCard={true}
            />
            <PoOrderDetailsList navigate={navigate} />
          </>
        )}
      </LinearGradientCard>
    </LinearGradient>
  );
};

export default PoOrderDetailsScreen;
