import React, { useCallback, useState } from 'react';
import { BaseLayout } from '../../layout';
import {
  DateRangeFilter,
  SendActionTooltip,
  DispatchNoteListContent,
  FilterModal,
  SelectAllCheckboxInHeader,
  useCustomDateRange,
  useUrlDateRange,
} from '@zonofi/seller-hub';
import {
  clearSelectedItemIds,
  clearSelectedItemsMap,
  DateRangeState,
  dispatch,
  DispatchList,
  FilterRoute,
  getIsSelectedAll,
  getSendType,
  updateIsSelectedAll,
  updateSelectedItemsMap,
  updateSendType,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { ReactComponent as ArrowLeft } from '@zonofi/svg-icons/arrow_left.svg';

export const DispatchNotesScreen: React.FC = () => {
  const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();
  const { applyNewDateRange } = useCustomDateRange();
  const sendType = useAppSelector(getSendType);
  const isSelectedAll = useAppSelector(getIsSelectedAll);

  const [filterPage, setFilterPage] = useState<string>('');
  const [showFilter, setShowFilter] = useState<boolean>(false);
  const [showSearch, setShowSearch] = useState<boolean>(false);
  const [dispatchNoteData, setDispatchNoteData] = useState<DispatchList[]>([]);

  const onSendDispatch = useCallback(() => {
    dispatch(updateSendType('sendDispatch'));
  }, []);

  const handleToggleSelectAll = () => {
    const nextValue = !isSelectedAll;
    dispatch(updateIsSelectedAll(nextValue));

    if (nextValue) {
      if (dispatchNoteData && dispatchNoteData?.length > 0)
        dispatch(updateSelectedItemsMap(dispatchNoteData));
    } else {
      // Unselecting all
      dispatch(clearSelectedItemIds());
      dispatch(clearSelectedItemsMap());
    }
  };

  return (
    <BaseLayout
      headerProps={{
        title: 'Dispatch Notes',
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
                type="DISPACH_NOTE"
                onSendDispatchNote={onSendDispatch}
              />
            ),
          },
        ],
        search: {
          enabled: showSearch,
          onSearchAction: () => setShowSearch(false),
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
      <DispatchNoteListContent setDispatchNoteData={setDispatchNoteData} />
      <FilterModal
        route={FilterRoute.Dispatch}
        onClose={() => setShowFilter(false)}
        open={showFilter}
        filterPage={filterPage}
      />
    </BaseLayout>
  );
};
