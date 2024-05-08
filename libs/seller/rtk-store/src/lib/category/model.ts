export interface CategoriesResponse  {
 
}

export interface CategoriesRequest {
    workspaceId: string;
    categoryCode?: string;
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