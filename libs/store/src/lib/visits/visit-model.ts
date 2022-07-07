export interface Visit {
    id: string
    createdDate: string
    updatedDate: string
    userId: string
    customerId: string
    lat: string
    lng: string
    visitedDateTime?: string
  }

  export interface VisitRequestParams{
    userId: string
    startDate: string
    endDate: string
  }