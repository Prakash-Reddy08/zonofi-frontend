import React from 'react';
import { render } from '@testing-library/react-native';

import CountdownTimer from './countdown-timer';

describe('CountdownTimer', () => {
  it('should render successfully', () => {
    const { container } = render(<CountdownTimer />);
    expect(container).toBeTruthy();
  });
});
