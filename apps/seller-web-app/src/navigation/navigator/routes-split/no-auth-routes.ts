import { ALL_ROUTES } from '@zonofi/shared';
import { lazy } from 'react';

const SettingsLayout = lazy(() =>
  import('../../../screens/Settings/settings-layout').then((m) => ({
    default: m.SettingsLayout,
  }))
);

const noAuthRoutes = [
  {
    value: ALL_ROUTES.PRIVACYPOLICY_DETAILS.path,
    element: SettingsLayout,
    permissions: ALL_ROUTES.PRIVACYPOLICY_DETAILS.permissions,
  },
  {
    value: ALL_ROUTES.TERMSANDCONDITIONS_DETAILS.path,
    element: SettingsLayout,
    permissions: ALL_ROUTES.TERMSANDCONDITIONS_DETAILS.permissions,
  },
  {
    value: ALL_ROUTES.CANCELLATION_REFUND_DETAILS.path,
    element: SettingsLayout,
    permissions: ALL_ROUTES.CANCELLATION_REFUND_DETAILS.permissions,
  },
  {
    value: ALL_ROUTES.CONTACTUS_DETAILS.path,
    element: SettingsLayout,
    permissions: ALL_ROUTES.CONTACTUS_DETAILS.permissions,
  },
];

export default noAuthRoutes;
