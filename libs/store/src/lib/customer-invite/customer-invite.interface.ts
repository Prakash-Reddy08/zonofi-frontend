import { store } from "../root/ReduxStore.store";

export interface CustomerInviteResponse {
    customerId: string;
    workspaceName: string;
    customerCode: string;
    profilePic?: any;
    senderWorkspaceId: string;
    mobileNumber: string;
    customerName: string;
}

export interface CustomerInviteRequest{
    inviteId? : string;
    forAllStatus : boolean;
}

export interface LastLinkClicked{
    path : string,
    inviteId : string
}

export type CustInviteRootState = ReturnType<typeof store.getState>;