import {localAppStorage} from "@zonofi/helpers";
import React from "react";
import appReducer from "./AppReducer";
import {persistReducer,persistStore} from 'redux-persist'
import { configureStore } from "@reduxjs/toolkit";
import { zonoApi } from "../api";

export const appConfigureStore = () => {

    const persistConfig = {
        key: 'root',
        storage: localAppStorage,
        // whitelist: [
        //     'userAuth'
        // ]
    }

    const rootReducer = (state:any,action:any) => {
        return appReducer(state,action)
    }

    const pReducer = persistReducer(persistConfig,rootReducer)

    const store = configureStore({
        reducer: pReducer,
        middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(zonoApi.middleware),
        // preloadedState: initialState,
    })

    return {
        // dispatch: store.dispatch,
        // getState: store.getState,
        persistor: persistStore(store),
        store: store
    }
}

