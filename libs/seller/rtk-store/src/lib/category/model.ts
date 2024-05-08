export interface CategoriesResponse  {
 
}

export interface CategoriesRequest {
    workspaceId: string;
    sellerWorkspaceId: string;
    categoryCode?: string;
    toplevelOnly?: boolean,
    includeProductCount?: boolean,
    pageSize: number,
    pageNo: number,
    sortOrder?: string,
}

export interface CreateCategoriesResponse {

}

export interface CreateCategoriesRequest {
    workspaceId: string;
    languageCode: string;
    name: string;
    categoryCode: string;
    description: string;
    parentId: number;
    customFields?: any;
}