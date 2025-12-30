import {
  addCatalogDownloadItems,
  clearSelectedItemIds,
  CustomerGroupMember,
  dispatch,
  FieldOpsCustomerListData,
  getCatalogDownloadStatus,
  getCustomerProfileSyncStatusForCustomer,
  getIsSelectedAll,
  getSearchKey,
  getWorkspaceId,
  updateCustomerProfileDownloadStatus,
  updateExtraDetails,
  updateIsSelectedAll,
  updateSelectedItemIds,
  useAppSelector,
  useLazyGetGroupMembersQuery,
} from '@zonofi/zono-money-store';
import { FIELD_OPS_ROUTES } from '../../constants';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useLoadAllApiData } from '../../hooks';
import { useCustomerProfileFetcher } from './use-customer-profile-fetcher';
import {
  NotificationData,
  useNotificationToast,
} from '@zonofi/seller-hub/notification';
import { customApiQueue } from '@zonofi/seller-hub/queue/request';

export const useCustomerRouteDetails = () => {
  const navigate = useNavigate();
  const { routeId } = useParams();
  const groupId = routeId;
  const [searchParams] = useSearchParams();
  const beatPlanId = searchParams.get('beatPlanId');

  const { fetchProfileLowPriority, fetchProfileHighPriority } =
    useCustomerProfileFetcher();

  const { onShowToast, onCloseToast } = useNotificationToast();

  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);
  const isSelectedAll = useAppSelector(getIsSelectedAll);
  const customerProfileSyncStatus = useAppSelector(
    getCustomerProfileSyncStatusForCustomer
  );
  const catalogDownloadStatusMap = useAppSelector(getCatalogDownloadStatus);

  const [getRouteCustomerListAPI, getRouteCustomerListResponse] =
    useLazyGetGroupMembersQuery();

  const [showCheckboxes, setShowCheckboxes] = useState(false);
  const [showSearch, setShowSearch] = useState<boolean>(false);

  const fetchFieldOpsCustomerList = useCallback(
    (params: { pageNo: number; maxPageSize: number }) => {
      getRouteCustomerListAPI({
        sellerWorkspaceId,
        pageNo: params.pageNo,
        pageSize: params.maxPageSize,
        groupId: groupId || '',
        // isSendVisits: true,
        // beatPlanId: beatPlanId || '',
      });
    },
    [sellerWorkspaceId, groupId, beatPlanId]
  );

  const memoizedRouteCustomerList = useMemo(
    () => getRouteCustomerListResponse?.data?.customerGroupMembers ?? [],
    [getRouteCustomerListResponse?.data?.customerGroupMembers]
  );

  const {
    data: fieldOpsCustomer,
    completed,
    resetAll,
    isPageLoading,
  } = useLoadAllApiData<CustomerGroupMember>({
    fetchDataApiCall: fetchFieldOpsCustomerList,
    apiResponseData: memoizedRouteCustomerList,
    isLoading: getRouteCustomerListResponse.isLoading,
    isError: getRouteCustomerListResponse.isError,
    maxPageSize: 100,
    dependencies: [groupId],
    uniqueKey: 'id',
    paginationMeta: {
      startRecord: getRouteCustomerListResponse?.data?.startRecord || 0,
      endRecord: getRouteCustomerListResponse?.data?.endRecord || 0,
      totalCount: getRouteCustomerListResponse?.data?.totalCount || 0,
    },
    searchText: searchKey,
    searchPaths: ['name'],
  });

  const onSelectItem = (id: string) => {
    dispatch(updateSelectedItemIds(id));
  };

  const onClickCustomer = (
    customerId: string,
    customerName: string,
    companyName: string,
    mobile?: string
  ) => {
    customApiQueue.cancelTaskById(customerId);
    fetchProfileHighPriority(customerId)
      .then(() => {
        dispatch(
          updateCustomerProfileDownloadStatus({
            customerId: customerId,
            status: true,
          })
        );
      })
      .catch((err) => {
        console.error(
          'Error fetching customer profile (bulk sync): ' + customerId,
          err
        );
      });
    dispatch(
      updateExtraDetails({
        customerId: customerId,
        customerName: customerName ?? '',
        companyName: companyName,
        ...(mobile && { mobile: mobile }),
      })
    );
    navigate(
      `${FIELD_OPS_ROUTES.CUSTOMER_PROFILE?.replace(':customerId', customerId)}`
    );
  };

  const handleToggleSelectAll = useCallback(() => {
    const next = !isSelectedAll;
    dispatch(updateIsSelectedAll(next));
    if (next) {
      const allCustomerIds =
        fieldOpsCustomer?.map((customer) => customer?.customerId) ?? [];
      dispatch(updateSelectedItemIds(allCustomerIds));
    } else {
      dispatch(clearSelectedItemIds());
    }
  }, [fieldOpsCustomer, completed, isSelectedAll]);

  const handleClearSelection = () => {
    dispatch(clearSelectedItemIds());
    setShowCheckboxes(false);
  };

  const customerIds = useMemo(
    () => fieldOpsCustomer.map((c) => c.customerId),
    [fieldOpsCustomer]
  );

  const customerCountMismatching = useMemo(() => {
    if (
      getRouteCustomerListResponse &&
      fieldOpsCustomer &&
      fieldOpsCustomer?.length <
        (getRouteCustomerListResponse?.data?.totalCount ?? 0)
    ) {
      return true;
    }
    return false;
  }, [getRouteCustomerListResponse, fieldOpsCustomer]);

  const allCustomerProfilesSynced = useMemo(() => {
    if (fieldOpsCustomer && fieldOpsCustomer.length > 0) {
      return fieldOpsCustomer.every((customer) =>
        customerProfileSyncStatus(customer.customerId)
      );
    }
    return false;
  }, [fieldOpsCustomer, customerProfileSyncStatus]);

  const displayNotification = useCallback((data: NotificationData) => {
    onShowToast({
      body: data.body,
      title: data.title,
      type: 'download',
    });

    setTimeout(() => {
      onCloseToast();
    }, 8000);
  }, []);

  useEffect(() => {
    if (
      completed &&
      fieldOpsCustomer?.length > 0 &&
      !allCustomerProfilesSynced
    ) {
      dispatch(
        addCatalogDownloadItems(
          fieldOpsCustomer?.map((customer) => customer?.id) || []
        )
      );
    }
  }, [completed, fieldOpsCustomer]);

  useEffect(() => {
    if (
      !isPageLoading &&
      completed &&
      Object.keys(catalogDownloadStatusMap).length ===
        fieldOpsCustomer?.length &&
      (!allCustomerProfilesSynced || customerCountMismatching)
    ) {
      let fieldOpsRouteCustomerListForProfileDownload =
        Object.entries(catalogDownloadStatusMap)
          .filter(([_, value]) => {
            return value.profile === false;
          })
          ?.map(([key, _]) => ({
            customerId: key,
          })) ?? [];

      if (fieldOpsRouteCustomerListForProfileDownload?.length === 0) {
        fieldOpsRouteCustomerListForProfileDownload = fieldOpsCustomer;
      }

      // LOW PRIORITY fetch queue
      const profileCalls = fieldOpsRouteCustomerListForProfileDownload.map(
        (customer) =>
          fetchProfileLowPriority(customer.customerId)
            .then(() => {
              dispatch(
                updateCustomerProfileDownloadStatus({
                  customerId: customer.customerId,
                  status: true,
                })
              );
            })
            .catch((err) => {
              console.error(
                'Error fetching customer profile (bulk sync): ' +
                  customer.customerId,
                err
              );
            })
      );

      profileCalls?.length > 0 &&
        Promise.all(profileCalls)
          .then(() => {
            console.log('Fetched Customer Profile Data for route : ', groupId);
          })
          .catch((err) => {
            console.error('Error fetching one or more profiles: ', err);
          });
    }
  }, [
    fieldOpsCustomer,
    allCustomerProfilesSynced,
    isPageLoading,
    completed,
    customerCountMismatching,
    catalogDownloadStatusMap,
  ]);

  return {
    fieldOpsCustomer,
    onSelectItem,
    onClickCustomer,
    resetAll,
    isPageLoading,
    showCheckboxes,
    setShowCheckboxes,
    getRouteCustomerListResponse,
    showSearch,
    setShowSearch,
    handleToggleSelectAll,
    handleClearSelection,
  };
};
