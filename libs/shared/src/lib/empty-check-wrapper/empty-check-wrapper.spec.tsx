import React from 'react';
import { render } from '@testing-library/react-native';

import EmptyCheckWrapper from './empty-check-wrapper';

describe('EmptyCheckWrapper', () => {
  it('should render successfully', () => {
    const { container } = render(<EmptyCheckWrapper />);
    expect(container).toBeTruthy();
  });
});
