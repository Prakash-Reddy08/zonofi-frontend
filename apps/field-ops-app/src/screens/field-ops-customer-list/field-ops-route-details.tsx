import React, { useCallback, useMemo, useState } from 'react';
import './field-ops-customer-list.scss';
import {
  SVGS as HubSVGS,
  SpinnerLoader,
  EmptyStateView,
  CustomerSkeleton,
  EndListView,
  CustomerListCard,
  FIELD_OPS_ROUTES,
  usePaginatedList,
  CommonButton,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../layout';
import { SVGS } from '../../assets';
import { ReactComponent as DownloadIcon } from '@zonofi/svg-icons/download.svg';
import { useNavigate, useParams } from 'react-router-dom';
import {
  CustomerGroupMember,
  clearSelectedItemIds,
  dispatch,
  getSelectedItemIds,
  getWorkspaceId,
  updateSelectedItemIds,
  useAppSelector,
  useLazyGetGroupMembersQuery,
} from '@zonofi/zono-money-store';

export const FieldOpsRouteDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const selectedCustomerIds = useAppSelector(getSelectedItemIds);
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const { routeId } = useParams();
  const groupId = routeId;

  const [getRouteCustomerListAPI, getRouteCustomerListResponse] =
    useLazyGetGroupMembersQuery();

  const fetchFieldOpsCustomerList = useCallback(
    (params: { pageNo: number; pageSize: number; refresh?: boolean }) => {
      getRouteCustomerListAPI({
        sellerWorkspaceId: sellerWorkspaceId,
        pageNo: params.refresh ? 1 : params.pageNo,
        pageSize: params.pageSize,
        groupId: groupId,
      });
    },
    []
  );

  const memoizedCustomersList = useMemo(
    () => getRouteCustomerListResponse?.data?.customerGroupMembers ?? [],
    [getRouteCustomerListResponse?.data?.customerGroupMembers]
  );

  const {
    data: fieldOpsCustomer,
    lastItemRef,
    resetAll,
    pageNo,
    onScroll,
    isPageLoading,
    isEndOfList,
  } = usePaginatedList<CustomerGroupMember>({
    fetchDataApiCall: fetchFieldOpsCustomerList,
    apiResponseData: memoizedCustomersList,
    isLoading: getRouteCustomerListResponse.isLoading,
    isError: getRouteCustomerListResponse.isError,
    uniqueKey: 'id',
    dependencies: [],
    paginationMeta: {
      startRecord: getRouteCustomerListResponse?.data?.startRecord || 0,
      endRecord: getRouteCustomerListResponse?.data?.endRecord || 0,
      totalCount: getRouteCustomerListResponse?.data?.totalCount || 0,
    },
  });

  const [showCheckboxes, setShowCheckboxes] = useState(false);

  const onSelectItem = (id: string) => {
    dispatch(updateSelectedItemIds(id));
  };

  const onClickCustomer = (customerId: string) => {
    navigate(
      `${FIELD_OPS_ROUTES.CUSTOMER_PROFILE?.replace(':id', customerId)}`
    );
  };

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: '',
          leftIcon: {
            icon: SVGS.BackIcon,
            onPress: () => {
              setShowCheckboxes(false);
              dispatch(clearSelectedItemIds());
              navigate(-1);
              // navigate(FIELD_OPS_ROUTES.CUSTOMER_LIST);
            },
          },
          rightIcons: [
            {
              icon: SVGS.SearchWhite,
              onPress: () => {
                // setIsSearchOpen((prev) => !prev);
              },
            },
            {
              icon: <DownloadIcon color="#ffffff" />,
              onPress: () => {
                setShowCheckboxes(!showCheckboxes);
                dispatch(clearSelectedItemIds());
              },
            },
          ],
          search: {
            enabled: false,
            onSearchAction: () => {
              // setIsSearchOpen((prev) => !prev);
            },
          },
        }}
        childrenClassName="field-ops-customers-list"
        onScroll={onScroll}
      >
        {getRouteCustomerListResponse?.isLoading ? (
          <CustomerSkeleton />
        ) : (
          <div className={`field-ops-customers-content`}>
            {fieldOpsCustomer?.length === 0 ? (
              <EmptyStateView
                imageSrc={HubSVGS.NoCustomer}
                message="No Active Customers Found"
              />
            ) : (
              <>
                {fieldOpsCustomer.map((customer, index) => (
                  <CustomerListCard
                    key={customer.id}
                    customer={{
                      id: customer?.id,
                      customerName: customer?.name,
                      companyName: customer?.companyName,
                      phone: customer?.phone,
                    }}
                    onCheckboxToggle={onSelectItem}
                    onCustomerSelect={onClickCustomer}
                    isFirst={index === 0}
                    isLast={index === fieldOpsCustomer.length - 1}
                    titleKey="customerName"
                    fallbackKeys={['companyName']}
                    selectionMode={showCheckboxes}
                  />
                ))}
                <div ref={lastItemRef} className="customer-last-item" />
                {!isEndOfList && <SpinnerLoader />}
                {isEndOfList && <EndListView />}
              </>
            )}
          </div>
        )}
        {selectedCustomerIds?.length > 0 && (
          <div className="field-ops-customers-button">
            <CommonButton
              text="Download Products"
              onPress={() => {}}
              spinnerStyle="field-ops-customers-button-view-spinner"
              loading={false}
              spinnerColor={'white'}
            />
          </div>
        )}
      </ScreenWrapper>
    </>
  );
};
