import React from 'react';
import { render } from '@testing-library/react-native';

import ItemUpiOptions from './item-upi-options';

describe('ItemUpiOptions', () => {
  it('should render successfully', () => {
    const { container } = render(<ItemUpiOptions />);
    expect(container).toBeTruthy();
  });
});
