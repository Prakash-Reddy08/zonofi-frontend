export interface GetSurveyFormByIdRequest {
  params: {
    sellerWorkspaceId: string;
    customerId?: string;
    teamMemberId?: string;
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

export interface SubmitSurveyFormResponse {
  id: string;
  formId: string;
  customerId: string;
  typebotId: any;
  resultId: string;
  answers: Record<any, any>;
  metadata: any;
  submittedAt: string;
  submittedBy: string;
}

export interface SubmitSurveyFormRequest {
  formId: string;
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    customerId: string;
    teamMemberId?: string;
    typebotId: string;
    resultId: string;
    answers: any;
  };
}

export interface ContinueChatRequest {
  sessionId: string;
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    prefilledVariables: {
      formAnswerId?: string;
      answers?: Record<any, any>;
      Order?: {
        id: number;
        status: string;
        refOrderNumber: string;
        inviteId: string;
        orderId: number;
        divisionId: any;
        headDivisionId: any;
        fullFillmentLocationId: string;
        orderPlacedAt: string;
        orderValue: number;
        orderValueWithTax: number;
        importSource: string;
      }[];
      notifyAgentForOrderPlaced?: string;
    };
  };
}

export interface SurveyFormAnswerByIdRequest {
  formAnswerId: string;
  params: {
    sellerWorkspaceId: string;
  };
}

export interface SurveyFormAnswerByIdResponse {
  id: string;
  formId: string;
  customerId: string;
  typebotId: any;
  resultId: string;
  answers: any;
  metadata: any;
  submittedAt: string;
  submittedBy: string;
  formJson: FormJson;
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

export interface StartBotSessionRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    typebotId: string;
    bot?: {
      code?: string;
      prefilledVariables?: Record<any, any>;
    };
    phone?: string;
    message?: string;
    workspaceId: string;
    waConfigId: string;
  };
}
