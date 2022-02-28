import { store } from "../root/ReduxStore.store";


export interface CustomerInviteResponse {
    inviteId: string
    seller?: Seller
    buyer?: Buyer
  }
  
  export interface Seller {
    workspaceId: string
    name: string
    address: string
  }
  
  export interface Buyer {
    workspaceId: string
    name: string
    address: string
  }
  


export interface LastLinkClicked{
    path : string,
    inviteId : string
}

export type CustInviteRootState = ReturnType<typeof store.getState>;