import { store } from './index';
import { getUser, getIsAuthenticated, userSlice } from './auth';
import { Api } from './api';

describe('Simulator Store', () => {
  it('should export store', () => {
    expect(store).toBeDefined();
    expect(typeof store.getState).toBe('function');
    expect(typeof store.dispatch).toBe('function');
  });

  it('should export selectors', () => {
    expect(typeof getUser).toBe('function');
    expect(typeof getIsAuthenticated).toBe('function');
  });

  it('should export userSlice', () => {
    expect(userSlice).toBeDefined();
    expect(userSlice.name).toBe('userAuth');
  });

  it('should export Api', () => {
    expect(Api).toBeDefined();
    expect(Api.reducerPath).toBe('simulatorApi');
  });

  it('should have correct initial state', () => {
    const state = store.getState();
    expect(state.userAuth).toBeDefined();
    expect(state.userAuth.isAuthenticated).toBe(false);
    expect(state.simulatorApi).toBeDefined();
  });
});
