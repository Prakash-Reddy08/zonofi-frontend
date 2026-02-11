import {
  SiftScreenEnum,
  clearAppliedFiltersByScreen,
  dispatch,
} from '@zonofi/seller-rtk-store';
import {
  CFA_COMMERCE_APP_ROUTES,
  SHARED_SVGS,
  SidebarIcons,
} from '@zonofi/shared';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export const useFiledsOpsHeader = () => {
  const location = useLocation();
  const lastPath = location?.pathname.split('/').filter(Boolean).pop();
  const navigate = useNavigate();

  const getSelectedTab = (path: string) => {
    switch (path) {
      case 'dashboard':
        return 0;
      case 'schedules':
        return 1;
      case 'plans':
        return 2;
      case 'routes':
        return 3;
      case 'sales-team':
        return 4;
      default:
        return 0;
    }
  };

  const [selectedTab, setSelectedTab] = useState<number>(
    getSelectedTab(lastPath)
  );

  const clearFilters = () => {
    dispatch(
      clearAppliedFiltersByScreen({ screen: SiftScreenEnum.BEAT_PLANS_SCREEN })
    );
  };

  useEffect(() => {
    switch (selectedTab) {
      case 0:
        clearFilters();
        navigate(CFA_COMMERCE_APP_ROUTES.FIELD_OPS_DASHBOARD);
        break;
      case 1:
        clearFilters();
        navigate(CFA_COMMERCE_APP_ROUTES.FIELD_OPS_BEAT_PLAN);
        break;
      case 2:
        clearFilters();
        navigate(CFA_COMMERCE_APP_ROUTES.FIELD_OPS_PLANS);
        break;
      case 3:
        clearFilters();
        navigate(CFA_COMMERCE_APP_ROUTES.FIELD_OPS_ROUTES);
        break;
      case 4:
        clearFilters();
        navigate(CFA_COMMERCE_APP_ROUTES.FIELD_OPS_SALES_TEAM);
        break;
      default:
        break;
    }
  }, [selectedTab]);

  const tabs = [
    {
      tabName: 'Dashboard',
      // tabIcon: SidebarIcons.Home,
      // tabWidth: 135,
    },
    {
      tabName: 'Schedules',
      // tabIcon: SHARED_SVGS.SchedulerIcon,
      // tabWidth: 125,
    },
    {
      tabName: 'Plans',
      // tabIcon: SHARED_SVGS.dynamicSegment,
      // tabWidth: 98,
    },
    {
      tabName: 'Routes',
      // tabIcon: SHARED_SVGS.GroupTabIconComponent,
      // tabWidth: 100,
    },
    {
      tabName: 'Sales Team',
      // tabIcon: SHARED_SVGS.CustomersTabIconComponent,
      // tabWidth: 125,
    },
  ];
  return {
    tabs,
    selectedTab,
    setSelectedTab,
  };
};
