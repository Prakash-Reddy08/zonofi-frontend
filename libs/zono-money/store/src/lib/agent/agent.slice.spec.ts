import { fetchAgent, agentAdapter, agentReducer } from './agent.slice';

describe('agent reducer', () => {
  it('should handle initial state', () => {
    const expected = agentAdapter.getInitialState({
      loadingStatus: 'not loaded',
      error: null,
    });

    expect(agentReducer(undefined, { type: '' })).toEqual(expected);
  });

  it('should handle fetchAgent', () => {
    let state = agentReducer(undefined, fetchAgent.pending(''));

    expect(state).toEqual(
      expect.objectContaining({
        loadingStatus: 'loading',
        error: null,
        entities: {},
        ids: [],
      })
    );

    state = agentReducer(state, fetchAgent.fulfilled([{ id: 1 }], ''));

    expect(state).toEqual(
      expect.objectContaining({
        loadingStatus: 'loaded',
        error: null,
        entities: { 1: { id: 1 } },
        ids: [1],
      })
    );

    state = agentReducer(state, fetchAgent.rejected(new Error('Uh oh'), ''));

    expect(state).toEqual(
      expect.objectContaining({
        loadingStatus: 'error',
        error: 'Uh oh',
        entities: { 1: { id: 1 } },
        ids: [1],
      })
    );
  });
});
