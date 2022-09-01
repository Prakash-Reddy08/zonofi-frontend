
import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import _ from 'lodash';
import { RootState } from 'State/ReduxStore';
import { RouteResponse, Route } from './RoutesModel';
import { routesList } from './RoutesThunk';

export interface RoutesState {
  state: RouteState;
  data: Route[];
  error: string;
}
export enum RouteState {
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
  IDLE = 'IDLE',
}
const initialState: RoutesState = {
  data: [],
  state: RouteState.IDLE,
  error: null,
};

const routesSlice = createSlice({
  name: 'routes',
  initialState,
  reducers: {
    addRoutes(state, action: PayloadAction<RouteResponse>) {
      if (action.payload.statusCode || action.payload.message) {
        state.error = action.payload.message;
        state.state = RouteState.ERROR;
      } else {
        //@ts-ignore
        state.data = action.payload;
        state.state = RouteState.SUCCESS;
      }
    },
  },
  extraReducers: {
    [(routesList.pending as unknown) as string]: (state) => {
      state.state = RouteState.LOADING;
    },
    [(routesList.fulfilled as unknown) as string]: (state, action) => {
      routesSlice.caseReducers.addRoutes(state, action);
    },
    [(routesList.rejected as unknown) as string]: (state, { payload }) => {
      if (payload) {
        //@ts-ignore
        state.error = payload.message;
      }
      state.state = RouteState.IDLE;
    },
  },
});

export const getRoutes = createSelector(
  (state: RootState) => state.routesData?.routes,
  (routes) => {
    return routes;
  },
);

export default routesSlice.reducer;
