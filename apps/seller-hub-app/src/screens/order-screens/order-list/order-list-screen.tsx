import React, { useCallback, useMemo, useState } from 'react';
import './order-list-screen.scss';
import {
  SearchByCriteria,
  useUrlDateRange,
  FilterModal,
  DateRangeFilter,
  OrderSearchResult,
  FilterButton,
  useCustomDateRange,
  updateSearchParameter,
  onSearchCancel,
  useOrderSearch,
  OrderListScreenContent,
  titleMap,
  SendActionTooltip,
  SelectAllCheckboxInHeader,
} from '@zonofi/seller-hub';
import {
  DateRangeState,
  FilterRoute,
  dispatch,
  getSearchParameter,
  getShowSearchWindow,
  updateShowSearchWindow,
  useAppSelector,
  updateSendType,
  getSendType,
  getIsSelectedAll,
  clearSelectedItemIds,
  clearSelectedItemsMap,
  updateIsSelectedAll,
  OrderDataResponse,
  updateSelectedItemsMap,
} from '@zonofi/zono-money-store';
import { BaseLayout } from '../../layout';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { ReactComponent as ArrowLeft } from '@zonofi/svg-icons/arrow_left.svg';
import { useLocation } from 'react-router-dom';

export const OrderListScreen: React.FC = () => {
  const { pathname } = useLocation();

  const searchParameter = useAppSelector(getSearchParameter);
  const showSearchWindow = useAppSelector(getShowSearchWindow);

  const { searchResult, isSearchListApiLoading } = useOrderSearch();

  const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();
  const { applyNewDateRange } = useCustomDateRange();
  const sendType = useAppSelector(getSendType);
  const isSelectedAll = useAppSelector(getIsSelectedAll);

  const lastPath = useMemo(() => pathname.split('/').pop(), [pathname]);

  const [showSearch, setShowSearch] = useState<boolean>(false);
  const [filterPage, setFilterPage] = useState<string>();
  const [showFilter, setShowFilter] = useState<boolean>(false);
  const [orderData, setOrderData] = useState<OrderDataResponse[]>([]);

  const onSendOrderReceipt = useCallback(() => {
    dispatch(updateSendType('sendOrderReceipt'));
  }, []);

  const handleToggleSelectAll = () => {
    const nextValue = !isSelectedAll;
    dispatch(updateIsSelectedAll(nextValue));

    if (nextValue) {
      if (orderData && orderData?.length > 0)
        dispatch(updateSelectedItemsMap(orderData));
    } else {
      // Unselecting all
      dispatch(clearSelectedItemIds());
      dispatch(clearSelectedItemsMap());
    }
  };

  return (
    <>
      <BaseLayout
        headerProps={{
          title: titleMap[lastPath as string],
          leftIcon: {
            icon: <ArrowLeft color="#ffffff" />,
            onPress:
              sendType?.length !== 0
                ? () => {
                    dispatch(updateSendType(''));
                    dispatch(clearSelectedItemIds());
                    dispatch(clearSelectedItemsMap());
                    dispatch(updateIsSelectedAll(false));
                  }
                : undefined,
          },
          layout: {
            usingBaseLayout: sendType?.length === 0,
          },
          rightIcons: [
            {
              icon: <SearchIcon color="#ffffff" />,
              onPress: () => setShowSearch(true),
            },
            {
              icon: <FilterButton route={FilterRoute.Order} />,
              onPress: () => {
                setFilterPage('Sort');
                setShowFilter(true);
              },
            },
            {
              icon: (
                <DateRangeFilter
                  dateRange={appliedDateRange}
                  setDateRange={(datesRange) => {
                    applyNewDateRange(datesRange as DateRangeState);
                  }}
                  handleCustomRange={() => {
                    setFilterPage('DateRange');
                    setShowFilter(true);
                  }}
                />
              ),
              allowCustomStyle: true,
            },
            {
              icon: (
                <SendActionTooltip
                  type="ORDER"
                  onSendOrderReceipt={onSendOrderReceipt}
                />
              ),
            },
          ],
          search: {
            enabled: showSearch,
            showWindow: showSearchWindow,
            setShowWindow: (value: boolean) => {
              dispatch(updateShowSearchWindow(value));
            },
            customElement: (
              <SearchByCriteria
                onUpdateSearchParameter={updateSearchParameter}
                onRemoveSearchKey={() => {
                  onSearchCancel();
                }}
                onSearchCancel={() => {
                  setShowSearch(false);
                  onSearchCancel();
                }}
              />
            ),
            results: searchResult &&
              searchResult.length > 0 &&
              searchParameter?.parameterId !== 'searchKeyword' && (
                <OrderSearchResult
                  searchResults={searchResult}
                  searchParameter={searchParameter}
                  onUpdateSearchParameter={updateSearchParameter}
                  setShowSearchWindow={(val) => {
                    dispatch(updateShowSearchWindow(val));
                  }}
                  isLoading={isSearchListApiLoading}
                />
              ),
          },
        }}
        screenProps={{ disableScroll: true }}
        filterProps={{
          ...(sendType?.length !== 0 && {
            selectCheckbox: (
              <SelectAllCheckboxInHeader
                handleToggleSelectAll={handleToggleSelectAll}
              />
            ),
          }),
        }}
      >
        <OrderListScreenContent
          searchResult={searchResult}
          setOrderData={setOrderData}
        />
      </BaseLayout>
      <FilterModal
        route={FilterRoute.Order}
        onClose={() => setShowFilter(false)}
        open={showFilter}
        filterPage={filterPage}
        dateSelectionMode="dateRange"
      />
    </>
  );
};
