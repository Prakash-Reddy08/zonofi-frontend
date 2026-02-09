import { ALL_ROUTES } from '@zonofi/shared';
import { lazy } from 'react';

const SettingsLayout = lazy(() =>
  import('../../../screens/Settings/settings-layout').then((m) => ({
    default: m.SettingsLayout,
  }))
);

export const noAuthRoutes = [
  {
    path: ALL_ROUTES.PRIVACYPOLICY_DETAILS.path,
    element: <SettingsLayout />,
    permissions: ALL_ROUTES.PRIVACYPOLICY_DETAILS.permissions,
  },
  {
    path: ALL_ROUTES.TERMSANDCONDITIONS_DETAILS.path,
    element: <SettingsLayout />,
    permissions: ALL_ROUTES.TERMSANDCONDITIONS_DETAILS.permissions,
  },
  {
    path: ALL_ROUTES.CANCELLATION_REFUND_DETAILS.path,
    element: <SettingsLayout />,
    permissions: ALL_ROUTES.CANCELLATION_REFUND_DETAILS.permissions,
  },
  {
    path: ALL_ROUTES.CONTACTUS_DETAILS.path,
    element: <SettingsLayout />,
    permissions: ALL_ROUTES.CONTACTUS_DETAILS.permissions,
  },
];
