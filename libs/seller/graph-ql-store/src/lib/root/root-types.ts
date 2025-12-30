import {
  createDispatchHook,
  createSelectorHook,
  TypedUseSelectorHook,
} from 'react-redux';
import { GraphQLReduxContext } from './redux-context';
import { store } from './store';

export type RootState = ReturnType<typeof store.getState>;

export const useGraphQLSelector: TypedUseSelectorHook<RootState> =
  createSelectorHook(GraphQLReduxContext);

export const useGraphQLDispatch = createDispatchHook(GraphQLReduxContext);

export { GraphQLReduxContext };
