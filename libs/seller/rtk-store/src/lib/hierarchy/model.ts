export type HierarchyResponse = HierarchyList[];

export interface HierarchyList {
  id: string;
  name: string;
  createdDate: string;
  updatedDate: string;
  workspaceId: string;
  updatedBy: any;
  groupsHierarchyDimensions?: GroupsHierarchyDimension[];
}

export interface GroupsHierarchyDimension {
  id: string;
  name: string;
  parentDimensionId: any;
  lineage: any;
  heritage: any;
  createdDate: string;
  groupsHierarchyId: string;
  updatedDate: string;
  workspaceId: string;
  updatedBy: any;
  groups?: Group[];
}

export interface Group {
  id: string;
  name: string;
  groupRefCode: any;
  createdDate: string;
  updatedDate: string;
  workspaceId: string;
  updatedBy: any;
  parentGroupId: string;
  lineage: any;
  heritage: any;
  groupsHierarchyDimensionsId: string;
}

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
