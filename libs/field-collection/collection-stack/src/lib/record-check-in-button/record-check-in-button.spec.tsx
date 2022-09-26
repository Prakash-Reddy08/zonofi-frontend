import React from 'react';
import { render } from '@testing-library/react-native';

import RecordCheckInButton from './record-check-in-button';

describe('RecordCheckInButton', () => {
  it('should render successfully', () => {
    const { container } = render(<RecordCheckInButton />);
    expect(container).toBeTruthy();
  });
});
