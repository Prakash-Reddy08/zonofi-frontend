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
}
