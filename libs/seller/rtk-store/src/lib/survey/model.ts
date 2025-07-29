export interface GetSurveyFormByIdRequest {
  params: {
    sellerWorkspaceId: string;
    customerId: string;
  };
  formId: string;
}

export interface GetSurveyFormByIdResponse {
  id: string;
  title: string;
  description: string;
  formJson: any;
  formType: string;
  workspaceId: string;
  createdBy: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface SubmitSurveyFormRequest {
  formId: string;
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    customerId: string;
    typebotId: string;
    resultId: string;
    answers: any;
  };
}

export interface ListSurveyFormsRequest {
  params: {
    workspaceId: string;
    sellerWorkspaceId: string;
    pageNo: number;
    pageSize: number;
    createdBy?: string;
    type?: string;
    status?: string;
    searchKey?: string;
  };
}

export enum ListSurveyFormType {
  'survey' = 'Survey',
  'feedback' = 'Feedback',
}

export interface ListSurveyFormsResponse {
  data: ListSurveyFormsResponseData[];
  filters: ListSurveyFormsFilters;
  pagination: ListSurveyFormsResponsePagination;
}

export interface ListSurveyFormsResponsePagination {
  pageNo: number;
  pageSize: number;
  totalCount: number;
  startRecord: number;
  endRecord: number;
}

export interface ListSurveyFormsResponseData {
  id: string;
  title: string;
  description: string;
  formJson: FormJson;
  formType: ListSurveyFormType;
  workspaceId: string;
  createdBy: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  totalAnswers: number;
}

export interface FormJson {
  pages: Page[];
  headerView?: string;
}

export interface Page {
  name: string;
  elements: Element[];
}

export interface Element {
  name: string;
  type: string;
  title: string;
  choices?: Choice[];
  showSelectAllItem?: boolean;
}

export interface Choice {
  text: string;
  value: string;
}

export interface ListSurveyFormsFilters {
  types: string[];
  statuses: string[];
  customers: FiltersCustomer[];
}

export interface FiltersCustomer {
  id: string;
  name: string;
}

export interface SurveyDetailsRequest {
  params: {
    workspaceId: string;
    sellerWorkspaceId: string;
  };
  formId: string;
}

export interface SurveyDetailsResponse {
  formId: string;
  formType: string;
  formJson: FormJson;
  createdBy: string;
  createdOn: string;
  totalResponses: number;
  title: string;
  description: string;
  formAnswers: SurveyDetailsResponseFormAnswer[];
}

export interface SurveyDetailsResponseFormAnswer {
  id: string;
  formId: string;
  customerId: string;
  customerName: string;
  typebotId?: string;
  teamMemberId?: string;
  teamMemberName?: string;
  submittedBy?: string;
  resultId: string;
  answers: any;
  submittedAt: string;
}

export interface CreateSurveyFormRequest {
  params: {
    workspaceId: string;
    sellerWorkspaceId: string;
  };
  body: {
    title: string;
    description: string;
    formJson: FormJson;
    formType: string;
    workspaceId: string;
    isActive: boolean;
  };
}

export interface UpdateSurveyFormByIdRequest {
  formId: string;
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    isActive?: boolean;
    title?: string;
    description?: string;
    formJson?: FormJson;
  };
}

export interface GetSurveyFormDetailsByIdRequest {
  answerId: string;
  params: {
    sellerWorkspaceId: string;
  };
}

export interface GetSurveyFormDetailsByIdResponse {
  id: string;
  formId: string;
  customerId: string;
  typebotId: any;
  resultId: string;
  answers: Record<string, any>;
  metadata: any;
  submittedAt: string;
  submittedBy: string;
  formJson: {
    pages: Array<{
      name: string;
      elements: Array<{
        name: string;
        type: string;
        title: string;
      }>;
    }>;
    title: string;
  };
}
