import { act, renderHook } from '@testing-library/react';
import * as React from 'react';

import useGenerateColumns from './use-generate-columns';

describe('useGenerateColumns', () => {
  it('should render successfully', () => {
    const { result } = renderHook(() => useGenerateColumns());

    expect(result.current.count).toBe(0);

    act(() => {
      result.current.increment();
    });

    expect(result.current.count).toBe(1);
  });
});
