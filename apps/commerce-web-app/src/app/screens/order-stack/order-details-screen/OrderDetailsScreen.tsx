import React, { useContext, useEffect, useState } from 'react';
import {
  ErrorVariants,
  LinearGradientCard,
  LoadingSpinner,
  OrderStatusEnum,
  ThemeContext,
} from '@zonofi/shared';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyGetOrderDetailQuery,
  dispatch,
  updateHeaderVisible,
  useCreateOrUpdateOrderMutation,
  showToast,
} from '@zonofi/seller-rtk-store';
import { ROUTES } from '../../../navigation';
import { useNavigate, useSearchParams ,useLocation} from 'react-router-dom';
import { CustomHeader } from '@zonofi/commerce-design-system';
import LinearGradient from 'react-native-linear-gradient';
import {
  DetailsHeader,
  OrderDetailsList,
  OrderDetailsSummary,
  ProductDetailsDrawer,
} from '@zonofi/commerce-masters-stack';

export const OrderDetailsScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const location = useLocation()
  const selectedTab = location.state && location.state.selectedTab
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const workspaceId = principalWorkspaceDetails?.sellerId;
  const cfaView = principalWorkspaceDetails.isCfa;
  const [fetch, response] = useLazyGetOrderDetailQuery();
  const [submitOrder, submitResponse] = useCreateOrUpdateOrderMutation();

  const [selectedId, setSelectedId] = useState(0);
  const [selectedIds, setSelectedIds] = useState([]);
  const [isOpen, setIsOpen] = React.useState(false);
  const orderId = parseInt(searchParams.get('oid'));

  const goBack = () => {
    if (!cfaView) {
      dispatch(updateHeaderVisible(true));
      navigate(ROUTES.PRINCIPAL_ORDER_LIST,{state:{selectedTab:selectedTab}});
    } else {
      navigate(ROUTES.CFA_ORDER_LIST);
    }
  };

  React.useEffect(() => {
    if (workspaceId && orderId) {
      fetch({
        workspaceId: workspaceId,
        orderId: orderId,
      });
    }
  }, [workspaceId, orderId]);

  const onSubmitOrder = () => {
    submitOrder({
      workspaceId: workspaceId,
      body: {
        documentDate: response.data?.documentDate,
        status: OrderStatusEnum.APPROVED,
        orderMetaData: response.data?.orderMetaData,
      },
    });
  };

  useEffect(() => {
    if (submitResponse.isSuccess) {
      dispatch(
        showToast({
          message: `Order ${response.data?.id} updated successfully...`,
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
      goBack();
    } else if (submitResponse.isError) {
      dispatch(
        showToast({
          // @ts-ignore
          message: submitResponse.error?.data?.message,
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  }, [submitResponse]);

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1, marginHorizontal: 10 }}
    >
      <DetailsHeader
        value={response?.data?.id?.toString()}
        goBack={goBack}
        status={response?.data?.status}
        tagRequired={true}
        isCfaView={cfaView}
        onSubmit={onSubmitOrder}
      />
      <OrderDetailsSummary summary={response?.data} isCfaView={cfaView} />
      <LinearGradientCard
        cardStyle={{
          flex: 1,
          borderRadius: 4,
        }}
      >
        {response.isLoading ? (
          <LoadingSpinner size={'large'} />
        ) : (
          <>
            <CustomHeader
              left={['heading']}
              right={['search', 'filter', 'break', 'pagination']}
              heading={{ text: 'Order Details' }}
              filter={{ listInputItemOptions: [], stringInputItemOptions: [] }}
              search={{ handleKeyEnter: () => {} }}
            />
            <OrderDetailsList
              data={response?.data?.lines}
              setSelectedId={setSelectedId}
              selectedIds={selectedIds}
              setSelectedIds={setSelectedIds}
              setIsOpen={setIsOpen}
            />
          </>
        )}
      </LinearGradientCard>
      <ProductDetailsDrawer
        open={isOpen}
        closeDrawer={() => {
          setIsOpen(false);
          setSelectedId(0);
        }}
        selectedId={selectedId}
        includeSku={true}
      />
    </LinearGradient>
  );
};

export default OrderDetailsScreen;
