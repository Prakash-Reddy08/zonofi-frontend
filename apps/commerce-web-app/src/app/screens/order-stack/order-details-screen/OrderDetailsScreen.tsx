import React, { useContext, useState } from 'react';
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
  updateCreateProduct,
} from '@zonofi/seller-rtk-store';
import { ROUTES } from '../../../navigation';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CustomHeader } from '@zonofi/commerce-design-system';
import LinearGradient from 'react-native-linear-gradient';
import {
  DetailsHeader,
  OrderDetailsList,
  OrderDetailsSummary,
  ProductDetailsDrawer,
} from '@zonofi/commerce-masters-stack';

export const OrderDetailsScreen: React.FC = () => {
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

  const [selectedId, setSelectedId] = useState(0);
  const [selectedIds, setSelectedIds] = useState([]);

  const [isOpen, setIsOpen] = React.useState(false);
  const [editableView, setEditableView] = useState(false);
  const editIcon = principalWorkspaceDetails?.type === 'S';
  // const [fetchPrincipalLedger, principalLedgerResponse] =
  //   useLazyGetPrincipalLedgerBalanceQuery();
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

  console.log(selectedId, 'orderDetailsId');
  // React.useEffect(() => {
  //   fetchPrincipalLedger({
  //     workspaceId: principalWorkspaceDetails?.customerId,
  //     params: {
  //       partyWorkspaceId: principalWorkspaceDetails?.id,
  //       fromDate: getCurrentFinancialYearDates().fiscalStart,
  //       toDate: getCurrentFinancialYearDates().fiscalEnd,
  //     },
  //   });
  // }, [principalWorkspaceDetails]);

  React.useEffect(() => {
    if (workspaceId && orderId) {
      fetch({
        workspaceId: workspaceId,
        orderId: orderId,
      });
    }
  }, [workspaceId, orderId]);

  console.log(response?.data?.id, orderId, 'order details');
  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1, paddingBottom: '0.2%' }}
    >
      <DetailsHeader
        value={response?.data?.id?.toString()}
        goBack={goBack}
        status={response?.data?.status}
        tagRequired={true}
      />
      <OrderDetailsSummary summary={response?.data} />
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
              heading={'Order Details'}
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
          setEditableView(false);
          dispatch(updateCreateProduct(false));
        }}
        selectedId={selectedId}
        enableIcon={editIcon}
        editableView={editableView}
        includeSku={true}
      />
    </LinearGradient>
  );
};

export default OrderDetailsScreen;
