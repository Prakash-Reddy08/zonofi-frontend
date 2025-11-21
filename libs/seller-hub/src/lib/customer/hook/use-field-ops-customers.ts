/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useCallback, useMemo, useEffect } from 'react';
import moment from 'moment';
import {
  FieldOpsCustomerListData,
  useLazyGetBeatPlanCustomerListQuery,
  DateRangeState,
  getWorkspaceId,
  useAppSelector,
  getUserData,
  dispatch,
  updateSelectedItemIds,
  useLazyGetRouteScheduleQuery,
  RouteScheduleResponse,
  Route,
  updateExtraDetails,
  addCatalogDownloadItems,
  useGetFieldOpsCustomerProfileDetailsMutation,
  getAllCustomerProfileSynced,
  updateCustomerProfileDownloadStatus,
  updateAllCustomerProfileSynced,
  useGetProductsByCustomerMutation,
  updateCatalogDownloadStatus,
  clearSelectedItemIds,
  getCatalogDownloadStatus,
} from '@zonofi/zono-money-store';
import { useLoadAllApiData } from '../../hooks';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { FIELD_OPS_ROUTES, SortDirection } from '../../constants';
import { useNotificationToast } from '../../notification';
import { DisplayNotificationObject } from '../../types';

export const useFieldOpsCustomers = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const paramTab = Number(searchParams?.get('tab'));
  const [showCalender, setShowCalender] = useState(false);
  const [showCheckboxes, setShowCheckboxes] = useState(false);
  const [selectedTab, setSelectedTab] = useState<number>(paramTab || 0);
  const [dateRangeSelection, setDateRangeSelection] =
    useState<DateRangeState | null>(null);

  const { onShowToast, onCloseToast } = useNotificationToast();

  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const teamMemberId = useAppSelector(getUserData).inviteId;
  const catalogDownloadStatusMap = useAppSelector(getCatalogDownloadStatus);
  const allCustomerProfilesSynced = useAppSelector(getAllCustomerProfileSynced);

  const [getFieldOpsCustomerListApi, getFieldOpsCustomerListResponse] =
    useLazyGetBeatPlanCustomerListQuery();

  const [getFieldOpsRouteListAPI, getFieldOpsRouteListAPIResponse] =
    useLazyGetRouteScheduleQuery();

  const [getFieldOpsCustomerProfileDetails] =
    useGetFieldOpsCustomerProfileDetailsMutation();

  const [getProductsListApi] = useGetProductsByCustomerMutation();

  // Display custom notification
  const displayNotification = useCallback(
    (payload: { title: string; body: string }) => {
      const data = payload as unknown as DisplayNotificationObject;

      onShowToast({
        body: data.body,
        title: data.title,
      });

      setTimeout(() => {
        onCloseToast();
      }, 8000);
    },
    []
  );

  const fetchFieldOpsCustomerList = useCallback(
    (params: { pageNo: number; maxPageSize: number; refresh?: boolean }) => {
      getFieldOpsCustomerListApi({
        sellerWorkspaceId: sellerWorkspaceId,
        teamMemberId: teamMemberId || '',
        pageNo: params.refresh ? 1 : params.pageNo,
        pageSize: params.maxPageSize,
      });
    },
    []
  );

  const fetchFieldOpsRouteList = useCallback(
    (params: { pageNo: number; maxPageSize: number; refresh?: boolean }) => {
      getFieldOpsRouteListAPI({
        sellerWorkspaceId: sellerWorkspaceId,
        teamMemberId: teamMemberId || '',
        pageNo: params.refresh ? 1 : params.pageNo,
        pageSize: params.maxPageSize,
      });
    },
    []
  );

  const totalCustomers = useMemo(
    () => getFieldOpsCustomerListResponse?.data?.pagination?.totalItems,
    [getFieldOpsCustomerListResponse?.data?.pagination?.totalItems]
  );

  const memoizedCustomersList = useMemo(
    () => getFieldOpsCustomerListResponse?.data?.data ?? [],
    [getFieldOpsCustomerListResponse?.data?.data]
  );

  const memoizedRouteList = useMemo(
    () => getFieldOpsRouteListAPIResponse?.data ?? [],
    [getFieldOpsRouteListAPIResponse?.data]
  );

  const tabs: { id: number; name: string }[] = useMemo(
    () => [
      {
        id: 0,
        name: 'All Customers',
      },
      {
        id: 1,
        name: 'Sort By Route',
      },
    ],
    []
  );

  const {
    data: fieldOpsCustomer,
    isPageLoading,
    resetAll,
  } = useLoadAllApiData<FieldOpsCustomerListData>({
    fetchDataApiCall: fetchFieldOpsCustomerList,
    apiResponseData: memoizedCustomersList,
    isLoading: getFieldOpsCustomerListResponse.isLoading,
    isError: getFieldOpsCustomerListResponse.isError,
    uniqueKey: 'id',
    maxPageSize: 100,
    dependencies: [selectedTab],
    paginationMeta: {
      startRecord:
        getFieldOpsCustomerListResponse?.data?.pagination?.startIndex || 0,
      endRecord:
        getFieldOpsCustomerListResponse?.data?.pagination?.endIndex || 0,
      totalCount:
        getFieldOpsCustomerListResponse?.data?.pagination?.totalItems || 0,
    },
  });

  const {
    data: routeData,
    isPageLoading: isPageLoadingRoute,
    resetAll: resetAllRoute,
  } = useLoadAllApiData<RouteScheduleResponse>({
    fetchDataApiCall: fetchFieldOpsRouteList,
    apiResponseData: memoizedRouteList,
    isLoading: getFieldOpsRouteListAPIResponse.isLoading,
    isError: getFieldOpsRouteListAPIResponse.isError,
    uniqueKey: 'id',
    maxPageSize: 100,
    dependencies: [selectedTab],
    paginationMeta: {
      startRecord: 0,
      endRecord: 0,
      totalCount: 0,
    },
  });

  const handleSelect = (ranges: any) => {
    const newRange: DateRangeState = {
      key: 'selection',
      startDate: moment(ranges.selection.startDate).startOf('day').toDate(),
      endDate: moment(ranges.selection.endDate).endOf('day').toDate(),
    };
    setDateRangeSelection(newRange);
  };

  const applyNewDateRange = useCallback(() => {
    if (dateRangeSelection) {
      setShowCalender(false);
      selectedTab === 0 ? resetAll() : resetAllRoute();
    }
  }, [selectedTab, dateRangeSelection]);

  const onClickCustomer = (
    customerId: string,
    customerName: string,
    companyName: string,
    mobile?: string
  ) => {
    dispatch(
      updateExtraDetails({
        customerId: customerId,
        customerName: customerName,
        companyName: companyName,
        ...(mobile && { mobile: mobile }),
      })
    );
    navigate(
      `${FIELD_OPS_ROUTES.CUSTOMER_PROFILE?.replace(':customerId', customerId)}`
    );
  };

  const onCartClick = () => {
    navigate(FIELD_OPS_ROUTES.OFFLINE_CART_LIST);
  };

  const onClickRoute = (route: Route) => {
    navigate(
      `${FIELD_OPS_ROUTES.ROUTE_DETAILS?.replace(':routeId', route?.id)}`
    );
  };

  const onSelectItem = (id: string) => {
    dispatch(updateSelectedItemIds(id));
  };

  const isEmptyData = useMemo(() => {
    if (selectedTab === 0) {
      return fieldOpsCustomer?.length === 0;
    }
    return routeData?.length === 0;
  }, [routeData, fieldOpsCustomer]);

  const handleGetAllDataApi = (
    pageNo: number = 0,
    totalCount: number | undefined = undefined,
    endRecord: number | undefined = undefined,
    customerId: string,
    promiseList: Promise<void>[] = []
  ) => {
    if (totalCount && endRecord && totalCount === endRecord) {
      dispatch(updateCatalogDownloadStatus({ customerId, status: true }));
      return;
    }
    const payload = {
      workspaceId: sellerWorkspaceId,
      params: {
        customerId: customerId,
        pageNo: pageNo,
        pageSize: 200,
      },
      body: {
        sortBy: 'sortOrder',
        sortDirection: SortDirection.ASCENDING,
        customerId: customerId,
        includeCategoryTreeList: true,
      },
    };
    promiseList.push(
      getProductsListApi(payload)
        ?.then((res) => {
          if ('data' in res) {
            if (res?.data?.total && res?.data?.endRecord) {
              handleGetAllDataApi(
                pageNo + 1,
                res?.data?.total,
                res?.data?.endRecord,
                customerId,
                promiseList
              );
            }
          }
        })
        .catch((err) => {
          console.error(
            'error in downloading catalog for customer : ',
            customerId
          );
        })
    );
  };

  const downloadCatalogForCustomers = useCallback(
    (customerIds?: string[]) => {
      let customerToDownloadCatalogsFor;
      if (!customerIds) {
        customerToDownloadCatalogsFor = fieldOpsCustomer;
      } else {
        customerToDownloadCatalogsFor = customerIds;
      }
      if (
        selectedTab === 0 &&
        ((!customerIds &&
          totalCustomers === customerToDownloadCatalogsFor?.length) ||
          customerIds)
      ) {
        setShowCheckboxes(false);
        dispatch(clearSelectedItemIds());
        const catalogApiCalls: Promise<void>[] = [];
        customerToDownloadCatalogsFor?.forEach((customer) => {
          const customerId =
            typeof customer === 'string' ? customer : customer?.id;
          handleGetAllDataApi(
            1,
            undefined,
            undefined,
            customerId,
            catalogApiCalls
          );
        });
        displayNotification({
          title: 'Download : catalog',
          body:
            'Catalog for all ' +
            totalCustomers +
            ' customers are downloading in the background',
        });
        Promise.all(catalogApiCalls)?.then((res) => {
          displayNotification({
            title: 'Download Success',
            body:
              'Catalog for all ' +
              totalCustomers +
              ' customers are downloaded successfully',
          });
        });
      }
    },
    [fieldOpsCustomer, totalCustomers]
  );

  useEffect(() => {
    setSearchParams({ tab: `${selectedTab}` });
  }, [selectedTab]);

  useEffect(() => {
    if (selectedTab === 0) {
      dispatch(
        addCatalogDownloadItems(
          memoizedCustomersList.map((customer) => customer.id)
        )
      );
    }
    // if (selectedTab === 1) {
    //   dispatch(
    //     addCatalogDownloadItems(memoizedRouteList.map((route) => route.id))
    //   );
    // }
  }, [memoizedCustomersList, memoizedRouteList]);

  useEffect(() => {
    if (
      selectedTab === 0 &&
      totalCustomers === fieldOpsCustomer.length &&
      !allCustomerProfilesSynced
    ) {
      const subscriptions: any[] = [];
      const fieldOpsCustomerListForProfileDownload =
        Object.entries(catalogDownloadStatusMap)
          .filter(([_, value]) => {
            return value.profile === false;
          })
          ?.map(([key, _]) => ({
            id: key,
          })) || fieldOpsCustomer;
      const profileCalls = fieldOpsCustomerListForProfileDownload.map(
        (customer) => {
          const payload = {
            customerId: customer.id,
            sellerWorkspaceId,
            body: {
              pageNo: 1,
              pageSize: 200,
              inviteIds: [customer.id],
            },
          };
          const req = getFieldOpsCustomerProfileDetails(payload);
          subscriptions.push(req);
          return req
            .then(() => {
              // Mark success (loading finished)
              dispatch(
                updateCustomerProfileDownloadStatus({
                  customerId: customer.id,
                  status: true,
                })
              );
            })
            .catch((err) => {
              dispatch(
                updateCustomerProfileDownloadStatus({
                  customerId: customer.id,
                  status: true,
                })
              );
              console.error(
                'Error fetching customer profile for ' + customer.id,
                err
              );
            });
        }
      );

      displayNotification({
        title: 'Download : Customer Profiles',
        body:
          'Customer profiles for all ' +
          totalCustomers +
          ' customers will be downloaded in a few seconds',
      });

      Promise.all(profileCalls)
        .then(() => {
          dispatch(updateAllCustomerProfileSynced(true));
          displayNotification({
            title: 'Download Success',
            body:
              'Successfully downloaded profiles for all ' +
              totalCustomers +
              ' customers.',
          });

          console.log('Fetched Customer Profile Data Successfully');
        })
        .catch((err) => {
          console.error('Error fetching one or more profiles: ', err);
        });

      return () => subscriptions.forEach((sub) => sub.abort());
    }
  }, [
    selectedTab,
    totalCustomers,
    fieldOpsCustomer,
    allCustomerProfilesSynced,
  ]);

  return {
    showCalender,
    setShowCalender,
    handleSelect,
    applyNewDateRange,
    fieldOpsCustomer,
    isPageLoading,
    fetchFieldOpsCustomerList,
    setDateRangeSelection,
    isLoading:
      getFieldOpsCustomerListResponse.isUninitialized ||
      getFieldOpsCustomerListResponse.isLoading,
    selectedTab,
    setSelectedTab,
    showCheckboxes,
    setShowCheckboxes,
    tabs,
    onClickCustomer,
    onSelectItem,
    routeData,
    isEmptyData,
    isPageLoadingRoute,
    onClickRoute,
    onCartClick,
    displayNotification,
    downloadCatalogForCustomers,
  };
};
