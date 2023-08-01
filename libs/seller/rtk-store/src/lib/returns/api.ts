import {
    Api,
} from '../../lib';
import _ from 'lodash';
import {
    FetchReturnOrdersResponse,
    GetReturnsRequest,
    FetchReturnOrderDetailsResponse,
    GetReturnOrderRequest
} from './model'

export const returnsApi = Api.injectEndpoints({
    endpoints: (builder) => ({
        getReturns: builder.mutation<
            FetchReturnOrdersResponse,
            { body: GetReturnsRequest, workSpaceId: string }
        >({
            query: (args) => ({
                url: `claims/return-orders/list/${args.workSpaceId}`,
                method: 'POST',
                body: args.body
            })
        }),
        getReturnDetails: builder.mutation<
            FetchReturnOrderDetailsResponse,
            { body: GetReturnOrderRequest, workSpaceId: string }
        >({
            query: (args) => ({
                url: `claims/return-orders/details/${args.workSpaceId}`,
                method: 'POST',
                body: args.body
            })
        }),

    })
})

export const {
    useGetReturnsMutation,
    useGetReturnDetailsMutation
} = returnsApi