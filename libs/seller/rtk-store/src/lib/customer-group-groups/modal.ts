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
  isParent?:boolean;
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
  