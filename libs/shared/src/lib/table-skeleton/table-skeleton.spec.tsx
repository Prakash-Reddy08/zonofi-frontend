import React from 'react';
import { render } from '@testing-library/react-native';

import { TableSkeleton } from './table-skeleton';

describe('TableSkeleton', () => {
  it('should render successfully', () => {
    const { container } = render(<TableSkeleton />);
    expect(container).toBeTruthy();
  });
});
