import { zonoApi } from "../api";
import { Visit, VisitRequestParams } from "./visit-model";

export const visitApi = zonoApi.injectEndpoints({
  endpoints: (builder) => ({
    getVisits: builder.query<Visit[], VisitRequestParams>({
      query: (VisitRequestParams) => ({
        url: `visit`,
        method: "GET",
        params: { VisitRequestParams},
      }),
    }),
  }),
});

export const { useLazyGetVisitsQuery } = visitApi;
