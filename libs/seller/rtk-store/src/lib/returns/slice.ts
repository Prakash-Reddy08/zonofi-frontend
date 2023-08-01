import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { returnsApi } from './api';
import _ from 'lodash';
import {
    FetchReturnOrdersResponse,
    // PrincipalWorkspaceDetails,
} from './model';


const SLICE_FEATURE_KEY = 'Returns'

interface ReturnData {
    returns: FetchReturnOrdersResponse | null
    // principalWorkspaceDetails: PrincipalWorkspaceDetails;
    selectedCustomer: {
        id: string;
        name: string;
    };
}

export const initialReturnState: ReturnData = {
    returns: null,
    // principalWorkspaceDetails: {
    //     sellerId: '',
    //     customerId: '',
    //     inviteId: '',
    //     id: '',
    //     isCfa: false,
    // },
    selectedCustomer: {
        id: '',
        name: '',
    },
}


export const returnsSlice = createSlice({
    name:SLICE_FEATURE_KEY,
    initialState:initialReturnState,
    reducers:{

    }
})