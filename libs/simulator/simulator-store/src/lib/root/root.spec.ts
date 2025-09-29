import { store, persistor, localAppStorage } from './index';
import { userSlice } from '../auth';

describe('Simulator Store Root', () => {
  it('should export store with correct configuration', () => {
    expect(store).toBeDefined();
    expect(typeof store.getState).toBe('function');
    expect(typeof store.dispatch).toBe('function');
  });

  it('should export persistor', () => {
    expect(persistor).toBeDefined();
    expect(typeof persistor.purge).toBe('function');
    expect(typeof persistor.flush).toBe('function');
  });

  it('should export localAppStorage', () => {
    expect(localAppStorage).toBeDefined();
  });

  it('should have correct initial state structure', () => {
    const state = store.getState();
    expect(state.userAuth).toBeDefined();
    expect(state.simulatorApi).toBeDefined();
  });

  it('should handle logout action correctly', () => {
    // Dispatch some action to change state
    store.dispatch(userSlice.actions.updateToken('test-token'));

    let state = store.getState();
    expect(state.userAuth.token).toBe('test-token');

    // Dispatch logout
    store.dispatch(userSlice.actions.logOut());

    state = store.getState();
    expect(state.userAuth.token).toBeUndefined();
    expect(state.userAuth.isAuthenticated).toBe(false);
  });

  it('should have Redux Persist configuration', () => {
    const state = store.getState();
    // Check if _persist key exists (added by redux-persist)
    expect(state._persist).toBeDefined();
  });
});
