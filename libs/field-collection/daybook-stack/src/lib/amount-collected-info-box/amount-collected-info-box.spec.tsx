import React from 'react';
import { render } from '@testing-library/react-native';

import AmountCollectedInfoBox from './amount-collected-info-box';

describe('AmountCollectedInfoBox', () => {
  it('should render successfully', () => {
    const { container } = render(<AmountCollectedInfoBox />);
    expect(container).toBeTruthy();
  });
});
