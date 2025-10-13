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
