import React, { useEffect, useState } from 'react';
import './criteria-drawer.scss';
import { LoadingSpinner, SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetPriceListCriteriaListQuery,
  CriteriaEnum,
  GetPriceListCriteriaListResponse,
} from '@zonofi/seller-rtk-store';
import {
  AvatarSizeVariants,
  DrawerWrapperNew,
  ZoAvatar,
} from '@zonofi/zo-components';
interface CriteriaDrawerProps {
  onCloseDrawer: () => void;
  priceListId: string;
  criteria: CriteriaEnum;
  totalCount: number;
}
export const CriteriaDrawer: React.FC<CriteriaDrawerProps> = ({
  onCloseDrawer,
  priceListId,
  criteria,
  totalCount,
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getListDataAPI, getListDataAPIResponse] =
    useLazyGetPriceListCriteriaListQuery();
  const [listData, setListData] = useState<
    GetPriceListCriteriaListResponse['data']
  >([]);
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    if (
      scrollTop + clientHeight >= scrollHeight - 20 &&
      !getListDataAPIResponse?.isLoading &&
      !getListDataAPIResponse?.isFetching &&
      getListDataAPIResponse?.data?.hasMore &&
      getListDataAPIResponse?.data?.data.length > 0
    ) {
      // reached bottom → load next page
      // onLoadMore?.(id);
      getListDataAPI({
        params: {
          limit: 20,
          page: (getListDataAPIResponse?.originalArgs?.params?.page || 0) + 1,
          type:
            criteria === CriteriaEnum.CUSTOMER
              ? 'customers'
              : criteria === CriteriaEnum.CFA
                ? 'cfas'
                : 'channels',
          sellerWorkspaceId: workspaceId,
        },
        priceListId,
        workspaceId,
      });
    }
  };
  useEffect(() => {
    getListDataAPI({
      params: {
        limit: 20,
        page: 1,
        type:
          criteria === CriteriaEnum.CUSTOMER
            ? 'customers'
            : criteria === CriteriaEnum.CFA
              ? 'cfas'
              : 'channels',
        sellerWorkspaceId: workspaceId,
      },
      priceListId,
      workspaceId,
    });
  }, []);

  useEffect(() => {
    if (
      !getListDataAPIResponse?.isLoading &&
      !getListDataAPIResponse?.isFetching &&
      getListDataAPIResponse?.isSuccess &&
      getListDataAPIResponse?.data
    ) {
      console.log(
        'dynamicSegmentsData',
        'tr',
        ...(getListDataAPIResponse.data?.data || [])
      );

      const data = [
        ...(getListDataAPIResponse?.originalArgs?.params?.page === 1
          ? []
          : listData || []),
        ...(getListDataAPIResponse.data?.data || []),
      ];
      console.log('data47', data);
      setListData(data);
    }
  }, [getListDataAPIResponse]);
  return (
    <DrawerWrapperNew open={true} onClose={() => onCloseDrawer()} width={'30%'}>
      <div className="criteria-drawer-container">
        <div className="criteria-drawer-container-header primary-font-semibold">
          <div className="criteria-drawer-container-header-left">
            <div className="criteria-drawer-container-header-left-main primary-font-semibold seller-font-size-regular">
              Price List Criterial Applied to
            </div>
            <div className="criteria-drawer-container-header-left-sub-text primary-font-regular seller-font-size-small">
              {totalCount || 0}{' '}
              {criteria === CriteriaEnum.CUSTOMER
                ? 'Customers'
                : criteria === CriteriaEnum.CFA
                  ? 'CFAs'
                  : 'Segments'}
            </div>
          </div>
          <img src={SHARED_SVGS.CloseIconNew} alt="" onClick={onCloseDrawer} />
        </div>
        <div className="criteria-drawer-container-content">
          <div
            className="criteria-drawer-container-content-list"
            onScroll={handleScroll}
          >
            {getListDataAPIResponse?.isLoading ? (
              <TableSkeleton columnCount={3} />
            ) : (
              <>
                {listData?.map((item) => {
                  const name =
                    criteria === CriteriaEnum.CUSTOMER
                      ? item?.firmName
                      : criteria === CriteriaEnum.CFA
                        ? item?.cfaName
                        : item?.channelName;
                  return (
                    <div
                      key={item?.id}
                      className="criteria-drawer-container-content-list-item"
                    >
                      <ZoAvatar
                        title={name || ''}
                        variant={AvatarSizeVariants.LARGE}
                      />
                      <div className="criteria-drawer-container-content-list-item-name primary-font-regular seller-font-size-regular">
                        {name}
                        {item?.phoneNumber && (
                          <div className="criteria-drawer-container-content-list-item-sub-text primary-font-regular seller-font-size-small">
                            {item?.phoneNumber?.slice(3)}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
                <div className="dynamic-segment-loader">
                  {getListDataAPIResponse?.isFetching && (
                    <LoadingSpinner size={'small'} />
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </DrawerWrapperNew>
  );
};
