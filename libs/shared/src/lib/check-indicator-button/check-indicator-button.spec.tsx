import React from 'react';
import { render } from '@testing-library/react-native';

import CheckIndicatorButton from './check-indicator-button';

describe('CheckIndicatorButton', () => {
  it('should render successfully', () => {
    const { container } = render(<CheckIndicatorButton />);
    expect(container).toBeTruthy();
  });
});
