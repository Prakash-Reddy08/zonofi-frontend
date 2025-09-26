import { ALL_ROUTES } from '@zonofi/shared';
import { lazy } from 'react';

const HomeLayout = lazy(() =>
  import('../../../screens/Home/home-layout').then((m) => ({
    default: m.HomeLayout,
  }))
);
const JTBDScreen = lazy(() =>
  import('../../../screens/jtbd-screen/jtbd-screen').then((m) => ({
    default: m.JTBDScreen,
  }))
);
const GrowDashboard = lazy(() =>
  import('../../../screens/grow-dashboard/grow-dashboard').then((m) => ({
    default: m.GrowDashboard,
  }))
);
const GrowCustomerDetailsScreen = lazy(() =>
  import(
    '../../../screens/grow-customer-details-screen/grow-customer-details-screen'
  ).then((m) => ({
    default: m.GrowCustomerDetailsScreen,
  }))
);

const miscSellerAppRoutes = [
  {
    value: '',
    element: HomeLayout,
    permissions: [],
  },
  {
    value: ALL_ROUTES.HOME_PAGE.path,
    element: HomeLayout,
    permissions: ALL_ROUTES.HOME_PAGE.permissions,
  },
  {
    value: ALL_ROUTES.JTBD_PAGE.path,
    element: JTBDScreen,
    permissions: ALL_ROUTES.JTBD_PAGE.permissions,
  },
  {
    value: ALL_ROUTES.GROW_DASHBOARD.path,
    element: GrowDashboard,
    permissions: ALL_ROUTES.GROW_DASHBOARD.permissions,
  },
  {
    value: ALL_ROUTES.GROW_DASHBOARD_CUSTOMER_DETAILS.path,
    element: GrowCustomerDetailsScreen,
    permissions: ALL_ROUTES.GROW_DASHBOARD_CUSTOMER_DETAILS.permissions,
  },
  {
    value: '/authenticate',
    element: HomeLayout,
    permissions: [],
  },
];

export default miscSellerAppRoutes;
