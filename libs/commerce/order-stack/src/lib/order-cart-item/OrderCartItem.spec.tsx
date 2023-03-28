import React from 'react';
import { render } from '@testing-library/react-native';

import OrderCartItem from './OrderCartItem';

describe('OrderCartItem', () => {
  it('should render successfully', () => {
    const { container } = render(<OrderCartItem />);
    expect(container).toBeTruthy();
  });
});
