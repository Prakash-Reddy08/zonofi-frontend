import { combineReducers } from "@reduxjs/toolkit";
import { userauthReducer } from "@zonofi/state";
import { zonoApi } from "../api";

const appReducer = combineReducers({
    [zonoApi.reducerPath]: zonoApi.reducer,
    userAuth: userauthReducer
})

export default appReducer