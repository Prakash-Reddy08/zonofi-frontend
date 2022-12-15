import React from 'react';
import { createDispatchHook, createSelectorHook, ReactReduxContextValue, TypedUseSelectorHook, useSelector } from 'react-redux';
import { AnyAction } from '@reduxjs/toolkit';


export const rtkStoreContext = React.createContext( {} as ReactReduxContextValue<any, AnyAction>);
export const useRtkStoreDispatch = createDispatchHook(rtkStoreContext);
export const useRtkStoreSelector = createSelectorHook(rtkStoreContext);