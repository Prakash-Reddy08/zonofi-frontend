import { createSlice } from '@reduxjs/toolkit';
import { CustomerVisitStatus } from './model';

export const TOAST_FEATURE_KEY = 'trip';

export interface TripState {
  currentTripId: string;
  visitedCustomers: Record<string, CustomerVisitStatus>;
}

export const initialTripState = {
  currentTripId: false,
  visitedCustomers: {},
};

export const tripSlice = createSlice({
  name: TOAST_FEATURE_KEY,
  initialState: initialTripState,
  reducers: {},
});
