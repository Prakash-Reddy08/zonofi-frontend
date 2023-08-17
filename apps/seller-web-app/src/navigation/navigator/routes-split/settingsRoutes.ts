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
} from '../../../screens';

const settingsRoutes = [
  {
    path: ALL_ROUTES.FIRM_DETAILS,
    element: SettingsLayout,
  },
  {
    path: ALL_ROUTES.CREDENTIALS,
    element: SettingsLayout,
  },
  {
    path: ALL_ROUTES.PAYMENTS,
    element: SettingsLayout,
  },
  {
    path: ALL_ROUTES.NOTIFICATIONS,
    element: SettingsLayout,
  },
  {
    path: ALL_ROUTES.TEAM_INVITES_LIST,
    element: SentTeamInviteListLayout,
  },
  {
    path: ALL_ROUTES.IMPORTS,
    element: ImportLayout,
  },
  {
    path: ALL_ROUTES.HIERARCHY_CREATE,
    element: CreateHierarchyLayout,
  },
  {
    path: ALL_ROUTES.HIERARCHY_LIST,
    element: HierarchyListLayout,
  },
  {
    path: ALL_ROUTES.HIERARCHY_GROUP,
    element: HierarchyGroupLayout,
  },
  {
    path: ALL_ROUTES.HIERARCHY_GROUP_CREATE,
    element: CreateGroupsLayout,
  },
  {
    path: ALL_ROUTES.HIERARCHY_SEGMENTATION,
    element: HierarchySegmentationLayout,
  },
];

export default settingsRoutes;
