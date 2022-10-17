export interface HierarchyPayload {
  createdDate: string;
  id: string;
  name: string;
  updatedBy: string;
  updatedDate: string;
  workspaceId: string;
  groupsHierarchyDimensions: hierarchyDimensions[];
}

interface hierarchyDimensions {
  groupsHierarchyId: string;
  heritage: string;
  id: string;
  lineage: string;
  name: string;
  parentGroupId: string;
  updatedBy: string;
  updatedDate: string;
  workspaceId: string;
  createdDate: string;
  groups: groups[];
}

interface groups {
  id: string;
  name: string;
  groupRefCode: string;
  createdDate: string;
  updatedDate: string;
  workspaceId: string;
  updatedBy: string;
  parentGroupId: string;
  lineage: string;
  heritage: string;
  groupsHierarchyDimensionsId: string;
  customerGroupAssignmentsId: string;
  teamGroupsAssignmentId: string;
}
