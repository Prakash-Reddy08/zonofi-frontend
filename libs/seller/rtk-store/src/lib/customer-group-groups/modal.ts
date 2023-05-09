export interface CustomerGroupModel {
  id: string;
  name: string;
  groupRefCode?: any;
  createdDate: Date;
  updatedDate: Date;
  workspaceId: string;
  updatedBy?: any;
  parentGroupId?: any;
  lineage?: any;
  heritage?: any;
  groupsHierarchyDimensionsId: string;
  isParent?: boolean;
}

export interface CreateGroupHierarchy {
  groupsHierarchyDimensionsId: string;
  groups: CustomerHierarchyGroup[];
}

export interface CreateGroupHierarchyResponse {
  id: string;
  name: string;
  groupRefCode: any;
  createdDate: string;
  updatedDate: string;
  workspaceId: string;
  updatedBy: any;
  parentGroupId: any;
  lineage: any;
  heritage: any;
  groupsHierarchyDimensionsId: string;
}

export interface CustomerHierarchyGroup {
  name: string;
}

export interface CustomerGroupChildGroup {
  id: string;
  name: string;
  groupRefCode?: any;
  createdDate: Date;
  updatedDate: Date;
  workspaceId: string;
  updatedBy?: any;
  parentGroupId: string;
  lineage?: any;
  heritage?: any;
  groupsHierarchyDimensionsId: string;
}
