import { ALL_ROUTES } from '@zonofi/shared';
import {
  CreateGroupsLayout,
  CreateHierarchyLayout,
  HierarchyGroupLayout,
  HierarchyListLayout,
  HierarchySegmentationLayout,
  ImportLayout,
  SentTeamInviteListLayout,
  SettingsLayout,
  AppsSubscriptionLayout
} from '../../../screens';

const settingsRoutes = [
  {
    value: ALL_ROUTES.FIRM_DETAILS.path,
    element: SettingsLayout,
  },
  {
    value: ALL_ROUTES.CONFIGURATIONS.path,
    element: AppsSubscriptionLayout,
  },
  {
    value: ALL_ROUTES.CREDENTIALS.path,
    element: SettingsLayout,
  },
  {
    value: ALL_ROUTES.PAYMENTS.path,
    element: SettingsLayout,
  },
  {
    value: ALL_ROUTES.NOTIFICATIONS.path,
    element: SettingsLayout,
  },
  {
    value: ALL_ROUTES.TEAM_INVITES_LIST.path,
    element: SentTeamInviteListLayout,
  },
  {
    value: ALL_ROUTES.IMPORTS.path,
    element: ImportLayout,
  },
  {
    value: ALL_ROUTES.HIERARCHY_CREATE.path,
    element: CreateHierarchyLayout,
  },
  {
    value: ALL_ROUTES.HIERARCHY_LIST.path,
    element: HierarchyListLayout,
  },
  {
    value: ALL_ROUTES.HIERARCHY_GROUP.path,
    element: HierarchyGroupLayout,
  },
  {
    value: ALL_ROUTES.HIERARCHY_GROUP_CREATE.path,
    element: CreateGroupsLayout,
  },
  {
    value: ALL_ROUTES.HIERARCHY_SEGMENTATION.path,
    element: HierarchySegmentationLayout,
  },
];

export default settingsRoutes;
