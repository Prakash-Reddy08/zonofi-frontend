import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  CheckinCustomer,
  ClockInData,
  CustomerVisitStatus,
  StockProductItem,
  Trip,
} from './model';
import { RootState } from '../root';
import { tripApi } from './api';
import moment from 'moment';
import { cloneDeep, isNull } from 'lodash';
import { Asset, CategoryFilterItem, Promotion } from '../products';

export const TRIP_FEATURE_KEY = 'trip';

export interface TripState {
  currentTrip: Trip;
  todayVisitedCustomers: Record<string, CustomerVisitStatus>;
  checkinCustomer: CheckinCustomer | null;
  todayClockInData: ClockInData;
  tripStockList: StockProductItem[];
  showStockTootTip: boolean;
  stockListWithQuantity: StockProductItem[];
}

export const initialTripState: TripState = {
  currentTrip: {
    tripId: '',
    visitId: '',
  },
  checkinCustomer: null,
  todayVisitedCustomers: {},
  todayClockInData: {
    totalWorkingHours: {
      hours: 0,
      minutes: 0,
    },
  },
  tripStockList: [],
  showStockTootTip: true,
  stockListWithQuantity: [],
};

export const tripSlice = createSlice({
  name: TRIP_FEATURE_KEY,
  initialState: initialTripState,
  reducers: {
    updateCurrentTrip(state, action: PayloadAction<Trip>) {
      const oldPayload = state.currentTrip;
      state.currentTrip = { ...oldPayload, ...action.payload };
    },
    updateCheckinCustomer(state, action: PayloadAction<CheckinCustomer>) {
      state.checkinCustomer = action.payload;
    },
    updateTodayVisitedCustomers(
      state,
      action: PayloadAction<{
        customerId: string;
        visitStatus: CustomerVisitStatus;
      }>
    ) {
      const todayVisitedCustomers: Record<string, CustomerVisitStatus> =
        state.todayVisitedCustomers;
      todayVisitedCustomers[action.payload.customerId] =
        action.payload.visitStatus;
      state.todayVisitedCustomers = todayVisitedCustomers;
    },
    updateTodayClockInData(state, action: PayloadAction<ClockInData>) {
      state.todayClockInData = action.payload;
    },
    updateTripStockList(state, action: PayloadAction<StockProductItem[]>) {
      state.tripStockList = action.payload;
    },
    updateShowStockToolTip(state, action: PayloadAction<boolean>) {
      state.showStockTootTip = action.payload;
    },
    updateStockWithQuantity: (
      state,
      action: PayloadAction<{
        productVariantId: number;
        quantity: string;
        name: string;
        assets: Asset[];
        promotions: Promotion[];
        categories: CategoryFilterItem[];
      }>
    ) => {
      const {
        productVariantId,
        quantity,
        name,
        assets,
        promotions,
        categories,
      } = action.payload;

      if (quantity.trim() === '') {
        state.stockListWithQuantity = state.stockListWithQuantity.filter(
          (item) => item.variantProductId !== productVariantId
        );
      } else {
        const existingProduct = state.stockListWithQuantity.find(
          (item) => item.variantProductId === productVariantId
        );

        if (existingProduct) {
          existingProduct.quantity = Number(quantity);
        } else {
          state.stockListWithQuantity.push({
            variantProductId: productVariantId,
            quantity: Number(quantity),
            productName: name,
            assets,
            categories,
            promotions,
          });
        }
      }
    },
    clearStockWithQuantity: (state) => {
      state.stockListWithQuantity = [];
    },
  },
  extraReducers(builder) {
    builder.addMatcher(
      tripApi.endpoints.tripClockInHistory.matchFulfilled,
      (state, action) => {
        const foundTodayHistory = action.payload.records.find(
          (history) => history?.date === moment().format('YYYY-MM-DD')
        );

        if (foundTodayHistory) {
          const clonedTodayHistory = cloneDeep(foundTodayHistory);
          // sort so that latest clockin time will come first
          const clockInSorted = clonedTodayHistory?.dayActivity?.sort((a, b) =>
            moment(b.clockIn).diff(moment(a.clockIn))
          );
          // agar h to take first one;
          const latestTripData = clockInSorted?.[0];
          const clockIn = latestTripData?.clockIn;
          const lastClockIn = clockInSorted?.at(-1)?.clockIn;
          const clockOut = latestTripData?.clockOut;
          const tripId = latestTripData?.tripId;

          tripSlice.caseReducers.updateCurrentTrip(state, {
            ...action,
            payload: { tripId: isNull(clockOut) ? tripId : '' },
          });

          const totalWorkingHours = clonedTodayHistory?.totalWorkingHours || {
            hours: 0,
            minutes: 0,
          };

          const payload: ClockInData = {
            lastClockIn,
            clockIn,
            clockOut,
            totalWorkingHours,
          };

          const updatedAction = {
            ...action,
            payload,
          };
          tripSlice.caseReducers.updateTodayClockInData(state, updatedAction);
        } else {
          tripSlice.caseReducers.updateCurrentTrip(state, {
            ...action,
            payload: {},
          });
        }
      }
    );
    builder.addMatcher(
      tripApi.endpoints.tripStockList.matchFulfilled,
      (state, action) => {
        const tripStockList = action.payload;
        tripSlice.caseReducers.updateTripStockList(state, {
          ...action,
          payload: tripStockList || [],
        });
      }
    );
    builder.addMatcher(
      tripApi.endpoints.tripCheckInHistory.matchFulfilled,
      (state, action) => {
        const startDate = action.meta.arg.originalArgs.startDate;
        const endDate = action.meta.arg.originalArgs.endDate;
        const isActive = action.meta.arg.originalArgs.isActive;
        const visits = action.payload.visits;

        if (
          isActive &&
          startDate === endDate &&
          startDate === moment().format('YYYY-MM-DD') &&
          visits.length
        ) {
          tripSlice.caseReducers.updateCurrentTrip(state, {
            ...action,
            payload: {
              visitId: visits?.[0]?.id || '',
              tripId: visits?.[0]?.tripId || '',
            },
          });

          const customerDetails = visits?.[0]?.customerDetails;

          if (customerDetails)
            tripSlice.caseReducers.updateCheckinCustomer(state, {
              ...action,
              payload: {
                id: customerDetails?.id,
                name: customerDetails?.name || customerDetails?.companyName,
                physicalAddress: customerDetails?.physicalAddress,
              },
            });
        }
      }
    );
  },
});

export const tripReducers = tripSlice.reducer;

export const {
  updateCurrentTrip,
  updateCheckinCustomer,
  updateTodayVisitedCustomers,
  updateTodayClockInData,
  updateShowStockToolTip,
  updateStockWithQuantity,
  clearStockWithQuantity,
} = tripSlice.actions;

export const getTripState = (rootState: RootState): TripState =>
  rootState[TRIP_FEATURE_KEY];

export const getCurrentTrip = createSelector(
  getTripState,
  (state) => state.currentTrip
);

export const getTodayVisitedCustomers = createSelector(
  getTripState,
  (state) => state.todayVisitedCustomers
);

export const getCheckinCustomer = createSelector(
  getTripState,
  (state) => state.checkinCustomer
);

export const getTodayClockInData = createSelector(
  getTripState,
  (state) => state.todayClockInData
);

export const getTripStockList = createSelector(
  getTripState,
  (state) => state.tripStockList
);

export const getCustomerVisitStatus = (customerId: string) =>
  createSelector(
    getTripState,
    (state) => state.todayVisitedCustomers[customerId]
  );

export const getShowStockToolTip = createSelector(
  getTripState,
  (state) => state.showStockTootTip
);

export const getStockListWithQuantity = createSelector(
  getTripState,
  (state) => state.stockListWithQuantity
);

export const getCurrentTripWithStock = createSelector(
  getTripState,
  (state) => ({ ...state.currentTrip, stock: state.tripStockList })
);
