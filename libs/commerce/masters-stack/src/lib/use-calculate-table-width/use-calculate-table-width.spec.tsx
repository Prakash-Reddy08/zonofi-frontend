import { act, renderHook } from '@testing-library/react';
import * as React from 'react';

import useCalculateTableWidth from './use-calculate-table-width';

describe('useCalculateTableWidth', () => {
  it('should render successfully', () => {
    const { result } = renderHook(() => useCalculateTableWidth());

    expect(result.current.count).toBe(0);

    act(() => {
      result.current.increment();
    });

    expect(result.current.count).toBe(1);
  });
});
