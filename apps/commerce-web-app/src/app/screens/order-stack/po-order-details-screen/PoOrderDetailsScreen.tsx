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
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const workspaceId = principalWorkspaceDetails?.sellerId;

  const [fetch, response] = useLazyGetPoOrderDetailsQuery();
  const orderId = searchParams.get('oid');

  const goBack = () => {
    dispatch(updateHeaderVisible(true));
    navigate(ROUTES.PRINCIPAL_ORDER_LIST);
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
        value={response?.data?.poNumber ?? 'TNQ9Y6M2NK'}
        goBack={goBack}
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
            <PoOrderDetailsList data={response?.data?.lines ?? []} />
          </>
        )}
      </LinearGradientCard>
    </LinearGradient>
  );
};

export default PoOrderDetailsScreen;
