import {
  dispatch,
  getExtraDetails,
  getSelectedItemIds,
  getUserData,
  getWorkspaceId,
  RouteScheduleResponse,
  updateSelectedItemSingleSelection,
  useAppSelector,
  useAssignRouteToCustomerMutation,
  useLazyGetRouteScheduleQuery,
} from '@zonofi/zono-money-store';
import { ScreenWrapper } from '../../layout';
import {
  CommonButton,
  EmptyStateView,
  RouteListCard,
  useLoadAllApiData,
} from '@zonofi/seller-hub';
import { useCallback, useMemo } from 'react';
import { SVGS } from '@zonofi/seller-hub';
import './assign-routes-screen.scss';

export const AssignRoutesScreen: React.FC = () => {
  const customerDetails = useAppSelector(getExtraDetails);
  const teamMemberId = useAppSelector(getUserData).inviteId;
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const selectedRouteId = useAppSelector(getSelectedItemIds);

  const [getFieldOpsRouteListAPI, getFieldOpsRouteListAPIResponse] =
    useLazyGetRouteScheduleQuery();
  const [assignRouteToCustomer] = useAssignRouteToCustomerMutation();

  const fetchFieldOpsRouteList = useCallback(
    (params: { pageNo: number; maxPageSize: number; refresh?: boolean }) => {
      getFieldOpsRouteListAPI({
        sellerWorkspaceId,
        teamMemberId: teamMemberId || '',
        pageNo: params.refresh ? 1 : params.pageNo,
        pageSize: params.maxPageSize,
      });
    },
    []
  );

  const handleAssignRouteById = useCallback(() => {
    if (selectedRouteId && customerDetails.customerId) {
      assignRouteToCustomer({
        body: {
          customerIds: [customerDetails?.customerId],
        },
        groupId: selectedRouteId?.[0],
        sellerWorkspaceId,
      });
    }
  }, [selectedRouteId, customerDetails?.customerId, sellerWorkspaceId]);

  const {
    data: routeData,
    isPageLoading: isPageLoadingRoute,
    resetAll: resetAllRoute,
  } = useLoadAllApiData<RouteScheduleResponse>({
    fetchDataApiCall: fetchFieldOpsRouteList,
    apiResponseData: getFieldOpsRouteListAPIResponse?.data ?? [],
    isLoading: getFieldOpsRouteListAPIResponse.isLoading,
    isError: getFieldOpsRouteListAPIResponse.isError,
    uniqueKey: 'id',
    maxPageSize: 100,
    dependencies: [],
    paginationMeta: undefined,
  });

  const isEmptyData = useMemo(() => {
    if (
      getFieldOpsRouteListAPIResponse?.isUninitialized ||
      getFieldOpsRouteListAPIResponse?.isLoading ||
      isPageLoadingRoute
    )
      return false;

    return routeData?.length === 0;
  }, [
    routeData,
    getFieldOpsRouteListAPIResponse.isUninitialized,
    getFieldOpsRouteListAPIResponse.isLoading,
    isPageLoadingRoute,
  ]);

  const onSelectItem = (id: string) => {
    dispatch(updateSelectedItemSingleSelection(id));
  };

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Assign Routes',
        subtitle: customerDetails?.customerName ?? '',
      }}
      showSteps
      stepsProps={{ currentStep: 3 }}
    >
      {isEmptyData ? (
        <EmptyStateView
          imageSrc={SVGS.NoCustomer}
          message="No Active Customers Found"
        />
      ) : (
        <div className="assign-route-list">
          {routeData?.map((route, index) => (
            <RouteListCard
              route={{
                id: route?.routeId,
                name: route?.route?.name,
                numberOfCustomers: route?.route?.customerCount ?? 0,
              }}
              isFirst={index === 0}
              isLast={index === routeData?.length - 1}
              selectionMode={true}
              onCheckboxToggle={onSelectItem}
            />
          ))}
        </div>
      )}
      {selectedRouteId?.length > 0 && (
        <CommonButton
          onPress={handleAssignRouteById}
          text="Assign Route"
          buttonStyle="assign-route-screen-btn"
        />
      )}
    </ScreenWrapper>
  );
};
