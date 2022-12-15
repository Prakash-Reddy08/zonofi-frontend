import React from 'react';
import { createDispatchHook, createSelectorHook, ReactReduxContextValue, TypedUseSelectorHook, useSelector } from 'react-redux';
import { RootState } from '@zonofi/seller-rtk-store';
import { AnyAction } from '@reduxjs/toolkit';
¯

export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
