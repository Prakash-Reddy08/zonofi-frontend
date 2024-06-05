export type PriceListResponse = PriceListItem[]

export interface PriceListItem {
  code: string
  name: string
  createdOn: string
  Type: string
  Criteria: string
  status: string
  noOfProducts: number
  filterBy: FilterBy
}

export interface FilterBy {
  cfa: Cfa[]
  customers: Customer[]
}

 interface Cfa {
  id: string
  cfaName: string
}

 interface Customer {
  id: string
}

export interface PriceListRequest {
  sellerWorkSpaceId: string;
}
