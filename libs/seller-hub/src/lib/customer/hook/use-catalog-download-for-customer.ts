import { useCallback } from 'react';
import { DisplayNotificationObject } from './../../types/interface';
import {
  FieldOpsCustomerListData,
  clearSelectedItemIds,
  dispatch,
  getIsSelectedAll,
  getWorkspaceId,
  updateCatalogDownloadStatus,
  useAppSelector,
  useGetProductsByCustomerMutation,
} from '@zonofi/zono-money-store';
import { SortDirection } from '../../constants';
import { useNotificationToast } from '../../notification';
import { useCustomerProfileFetcher } from './use-customer-profile-fetcher';
export const useCatalogDownlaodForCustomer = () => {
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);

  const { fetchCatalogListLowPriority } = useCustomerProfileFetcher();

  const { onShowToast, onCloseToast } = useNotificationToast();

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
  const handleGetAllDataApi = (
    pageNo: number = 0,
    totalCount: number | undefined = undefined,
    endRecord: number | undefined = undefined,
    customerId: string,
    promiseList: Promise<void>[] = []
  ) => {
    if (
      (totalCount && endRecord && totalCount === endRecord) ||
      totalCount === 0
    ) {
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
      fetchCatalogListLowPriority(payload)
        ?.then((res) => {
          if (res?.total && res?.endRecord) {
            handleGetAllDataApi(
              pageNo + 1,
              res?.total,
              res?.endRecord,
              customerId,
              promiseList
            );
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
    ({
      customerIds = [],
      setShowCheckboxes = () => {},
      selectedTab = undefined,
      fieldOpsCustomer = undefined,
      totalCustomers = 0,
    }: {
      customerIds?: string[];
      setShowCheckboxes?: (val: boolean) => void;
      selectedTab?: number;
      fieldOpsCustomer?: FieldOpsCustomerListData[];
      totalCustomers?: number;
    }) => {
      let customerToDownloadCatalogsFor:
        | string[]
        | FieldOpsCustomerListData[]
        | undefined;
      if (!customerIds) {
        customerToDownloadCatalogsFor = fieldOpsCustomer || [];
      } else {
        customerToDownloadCatalogsFor = customerIds;
      }
      if (
        (selectedTab && selectedTab === 0) ||
        (!customerIds &&
          totalCustomers &&
          totalCustomers === customerToDownloadCatalogsFor?.length) ||
        customerIds
      ) {
        setShowCheckboxes?.(false);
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
        totalCustomers &&
          displayNotification({
            title: 'Downloading : Product Catalog',
            body:
              `Catalog for ${customerIds && customerIds?.length > 0 ? 'all ' : ''}` +
              totalCustomers +
              ' customers are downloading in the background',
          });
        Promise.all(catalogApiCalls)?.then((res) => {
          totalCustomers &&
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
    []
  );

  return { downloadCatalogForCustomers, handleGetAllDataApi };
};
