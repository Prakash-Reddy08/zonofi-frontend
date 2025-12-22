import { useCallback, useEffect, useState } from 'react';
import {
  dispatch,
  ErrorVariants,
  getExtraDetails,
  getSearchKey,
  getSelectedItemIds,
  getUserData,
  getWorkspaceId,
  RouteScheduleResponse,
  showToast,
  updateSelectedItemSingleSelection,
  useAppSelector,
  useAssignRouteToCustomerMutation,
  useLazyGetRouteScheduleQuery,
} from '@zonofi/zono-money-store';
import { ScreenWrapper } from '../../layout';
import {
  CommonButton,
  FIELD_OPS_ROUTES,
  ListSkeleton,
  NetworkStatus,
  RouteListCard,
  useLoadAllApiData,
} from '@zonofi/seller-hub';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import './assign-routes-screen.scss';
import { useNavigate } from 'react-router-dom';

export const AssignRoutesScreen: React.FC = () => {
  const navigate = useNavigate();
  const customerDetails = useAppSelector(getExtraDetails);
  const teamMemberId = useAppSelector(getUserData).inviteId;
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const selectedRouteId = useAppSelector(getSelectedItemIds);
  const searchKey = useAppSelector(getSearchKey);

  const [showSearch, setShowSearch] = useState(false);

  const [getFieldOpsRouteListAPI, getFieldOpsRouteListAPIResponse] =
    useLazyGetRouteScheduleQuery();
  const [assignRouteToCustomer, assignRouteToCustomerResponse] =
    useAssignRouteToCustomerMutation();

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

  const { data: routeData, isPageLoading } =
    useLoadAllApiData<RouteScheduleResponse>({
      fetchDataApiCall: fetchFieldOpsRouteList,
      apiResponseData: getFieldOpsRouteListAPIResponse?.data ?? [],
      isLoading: getFieldOpsRouteListAPIResponse.isLoading,
      isError: getFieldOpsRouteListAPIResponse.isError,
      uniqueKey: 'id',
      maxPageSize: 100,
      dependencies: [],
      paginationMeta: undefined,
      searchText: searchKey,
      searchPaths: ['route.name'],
    });

  const handleAssignRouteById = useCallback(() => {
    if (selectedRouteId && customerDetails?.customerId) {
      assignRouteToCustomer({
        body: {
          customerIds: [customerDetails?.customerId],
        },
        groupId: selectedRouteId?.[0],
        sellerWorkspaceId,
      });
    }
  }, [selectedRouteId]);

  useEffect(() => {
    if (
      assignRouteToCustomerResponse.isSuccess &&
      assignRouteToCustomerResponse.data?.id
    ) {
      navigate(FIELD_OPS_ROUTES.ADD_CUSTOMER_LIST);
    }
    if (assignRouteToCustomerResponse.isError) {
      dispatch(
        showToast({
          message: 'Field to assign routes',
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  }, [assignRouteToCustomerResponse]);

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Assign Routes',
        subtitle: customerDetails?.customerName ?? '',
        rightIcons: [
          {
            icon: <NetworkStatus />,
            allowCustomStyle: true,
          },
          {
            icon: <SearchIcon color="#ffffff" />,
            onPress: () => setShowSearch(true),
          },
        ],
        search: {
          enabled: showSearch,
          placeholderText: 'Search for Routes',
          onSearchAction: () => setShowSearch(false),
        },
      }}
      showSteps
      stepsProps={{ currentStep: 3 }}
    >
      <div className="assign-route-container">
        <div className="assign-route-list">
          {isPageLoading ? (
            <ListSkeleton height={60} className="assign-route-list--loader" />
          ) : (
            routeData?.map((route, index) => (
              <RouteListCard
                route={{
                  id: route?.routeId,
                  name: route?.route?.name,
                  numberOfCustomers: route?.route?.customerCount ?? 0,
                }}
                isFirst={index === 0}
                isLast={index === routeData?.length - 1}
                selectionMode={true}
                onCheckboxToggle={(id) =>
                  dispatch(updateSelectedItemSingleSelection(id))
                }
              />
            ))
          )}
        </div>
        {selectedRouteId?.length > 0 && (
          <div className="assign-route-button--container">
            <CommonButton
              onPress={handleAssignRouteById}
              text="Assign Route"
              buttonStyle="assign-route-button--container-view"
              loading={assignRouteToCustomerResponse?.isLoading}
              spinnerColor="white"
              spinnerSize={20}
            />
          </div>
        )}
      </div>
    </ScreenWrapper>
  );
};
