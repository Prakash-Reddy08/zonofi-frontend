import { act, renderHook } from '@testing-library/react';
import * as React from 'react';

import useGenerateTableHeader from './use-generate-table-header';

describe('useGenerateTableHeader', () => {
  it('should render successfully', () => {
    const { result } = renderHook(() => useGenerateTableHeader());

    expect(result.current.count).toBe(0);

    act(() => {
      result.current.increment();
    });

    expect(result.current.count).toBe(1);
  });
});
