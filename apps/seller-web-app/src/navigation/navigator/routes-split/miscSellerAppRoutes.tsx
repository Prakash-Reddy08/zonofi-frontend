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

const GrowQueryDetailsScreen = lazy(() =>
  import('../../../screens/grow-query-details/grow-query-details').then(
    (m) => ({
      default: m.GrowQueryDetails,
    })
  )
);

const PageNotFoundLayout = lazy(() =>
  import('../../../screens/PageNotFound/page-not-found').then((m) => ({
    default: m.PageNotFoundLayout,
  }))
);

export const miscSellerAppRoutes = [
  {
    path: ALL_ROUTES.HOME_PAGE.path,
    element: <HomeLayout />,
    permissions: ALL_ROUTES.HOME_PAGE.permissions,
  },
  {
    path: ALL_ROUTES.JTBD_PAGE.path,
    element: <JTBDScreen />,
    permissions: ALL_ROUTES.JTBD_PAGE.permissions,
  },
  {
    path: ALL_ROUTES.GROW_DASHBOARD.path,
    element: <GrowDashboard />,
    permissions: ALL_ROUTES.GROW_DASHBOARD.permissions,
  },
  {
    path: ALL_ROUTES.GROW_DASHBOARD_CUSTOMER_DETAILS.path,
    element: <GrowCustomerDetailsScreen />,
    permissions: ALL_ROUTES.GROW_DASHBOARD_CUSTOMER_DETAILS.permissions,
  },
  {
    path: ALL_ROUTES.GROW_QUERY_DETAILS.path,
    element: <GrowQueryDetailsScreen />,
    permissions: ALL_ROUTES.GROW_QUERY_DETAILS.permissions,
  },
  {
    path: '/authenticate',
    element: <HomeLayout />,
    permissions: [],
  },
  {
    path: '*',
    element: <PageNotFoundLayout />,
  },
];
