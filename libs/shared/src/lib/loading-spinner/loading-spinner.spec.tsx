import React from 'react';
import { render } from '@testing-library/react-native';

import LoadingSpinner from './loading-spinner';

describe('LoadingSpinner', () => {
  it('should render successfully', () => {
    const { container } = render(<LoadingSpinner />);
    expect(container).toBeTruthy();
  });
});
