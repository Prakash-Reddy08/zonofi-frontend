import React, { useMemo, useState, useEffect } from 'react';
import TabContext from '@mui/lab/TabContext';
import { useLocation, useNavigate } from 'react-router-dom';
import { ThreadsTabBar } from './threads-tab-bar';
import {
  ChannelTypeEnum,
  closeChatActionDrawer,
  dispatch,
  getAppliedThreadsFilter,
  getThreadTabNavigationValue,
  threadsFiltersInitialState,
  ThreadTypeEnum,
  updateAppliedThreadsFitler,
  updateCurrentChannel,
  updateSelectedMessage,
  updateThreadTabNavigationValue,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ALL_ROUTES } from '@zonofi/shared';
import './threads-navigator-view.scss';
import { ThreadsList } from '../threads-list';
import { ThreadSidePanelClearFilter } from '../threads-side-panel-header';

export const ThreadsNavigatorView: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const appliedFilters = useAppSelector(getAppliedThreadsFilter);
  const threadTabNavigationValue = useAppSelector(getThreadTabNavigationValue);

  // Determine initial value based on current route and Redux state
  const getInitialValue = (): ThreadTypeEnum => {
    if (location.pathname === ALL_ROUTES.THREAD_GROUPS_ROUTE.path) {
      return ChannelTypeEnum.GROUPTHREAD;
    }
    // For /admin/thread, use Redux state if it's a valid ThreadTypeEnum, otherwise default to CUSTOMERTHREAD
    if (
      threadTabNavigationValue === ChannelTypeEnum.CUSTOMERTHREAD ||
      threadTabNavigationValue === ChannelTypeEnum.ISSUETHREAD ||
      threadTabNavigationValue === ChannelTypeEnum.GROUPTHREAD
    ) {
      return threadTabNavigationValue as ThreadTypeEnum;
    }
    return ChannelTypeEnum.CUSTOMERTHREAD;
  };

  const [value, setValue] = useState<ThreadTypeEnum>(getInitialValue());

  // Sync tab value with route changes
  useEffect(() => {
    const newValue = getInitialValue();
    if (newValue !== value) {
      setValue(newValue);
      dispatch(updateThreadTabNavigationValue(newValue));
    }
  }, [location.pathname, threadTabNavigationValue]);

  const handleChange = (_: React.SyntheticEvent, newValue: ThreadTypeEnum) => {
    setValue(newValue);
    dispatch(updateThreadTabNavigationValue(newValue));
    dispatch(closeChatActionDrawer());
    dispatch(updateCurrentChannel(''));
    dispatch(updateSelectedMessage({ action: null, envelope: undefined }));

    // Navigate to appropriate route
    if (newValue === ChannelTypeEnum.GROUPTHREAD) {
      navigate(ALL_ROUTES.THREAD_GROUPS_ROUTE.path);
    } else {
      // For CUSTOMERTHREAD and ISSUETHREAD, navigate to base route
      navigate(ALL_ROUTES.THREAD_BASE_ROUTE.path);
    }
  };

  const appliedFiltersCount = useMemo(() => {
    return appliedFilters?.filteredChannels?.length || 0;
  }, [appliedFilters]);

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
      <ThreadsList type={value} />
    </TabContext>
  );
};
