import React, { useMemo, useRef, useState } from 'react';
import TabContext from '@mui/lab/TabContext';
import { ThreadsTabBar } from './threads-tab-bar';
import {
  ChannelTypeEnum,
  closeChatActionDrawer,
  dispatch,
  getAppliedThreadsFilter,
  threadsFiltersInitialState,
  updateAppliedThreadsFitler,
  updateCurrentChannel,
  updateSelectedMessage,
  updateThreadTabNavigationValue,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import './threads-navigator-view.scss';
import { ThreadsList } from '../threads-list';
import { ThreadSidePanelClearFilter } from '../threads-side-panel-header';

export const ThreadsNavigatorView: React.FC = () => {
  const [value, setValue] = useState<ChannelTypeEnum>(
    ChannelTypeEnum.CUSTOMERTHREAD
  );
  const prevTabValue = useRef('');
  const appliedFilters = useAppSelector(getAppliedThreadsFilter);

  const handleChange = (_: React.SyntheticEvent, newValue: ChannelTypeEnum) => {
    prevTabValue.current = value;
    setValue(newValue);
    dispatch(updateThreadTabNavigationValue(newValue));
    dispatch(closeChatActionDrawer());
    dispatch(updateCurrentChannel(''));
    dispatch(updateSelectedMessage({ action: null, envelope: undefined }));
  };

  const appliedFiltersCount = useMemo(() => {
    return appliedFilters?.filteredChannels?.length || 0;
  }, [appliedFilters]);

  const isTabChanged = useMemo(() => value !== prevTabValue.current, [value]);

  return (
    <TabContext value={value}>
      <ThreadsTabBar handleChange={handleChange} />
      {appliedFiltersCount > 0 && (
        <ThreadSidePanelClearFilter
          numOfFilters={appliedFiltersCount}
          clearFilters={() => {
            dispatch(
              updateAppliedThreadsFitler({
                threadsFilters: {
                  ...threadsFiltersInitialState,
                  filteredChannels: null,
                },
              })
            );
          }}
        />
      )}
      <ThreadsList type={value} isTabChanged={isTabChanged} />
    </TabContext>
  );
};
