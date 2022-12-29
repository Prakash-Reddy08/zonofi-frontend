import React from 'react';
import { render } from '@testing-library/react-native';

import { LinearBackgroundWrapper } from './linear-background-wrapper';

describe('LinearBackgroundWrapper', () => {
  it('should render successfully', () => {
    const { container } = render(<LinearBackgroundWrapper />);
    expect(container).toBeTruthy();
  });
});
