import { store } from "../root/ReduxStore.store";


export interface CustomerInviteResponse {
    inviteId: string
    seller: Seller
    buyer: Buyer
  }
  
  export interface Seller {
    workspaceId: string
    name: string
    // address: Address
    phone: string
  }
  
  export interface Buyer {
    workspaceId: string
    name: string
    // address: Address
    phone: string
  }
  


export interface LastLinkClicked{
    path : string,
    inviteId : string
}

export interface CustInviteAddress {
  neighborhood: string;
  suburb: string;
  apartment: string;
  postcode: string;
  city: string;
  state: string;
  country: string;
}

export type CustInviteRootState = ReturnType<typeof store.getState>;