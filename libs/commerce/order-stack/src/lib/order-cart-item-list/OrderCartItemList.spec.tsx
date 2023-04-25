import React from 'react';
import { render } from '@testing-library/react-native';

import OrderCartItemList from './OrderCartItemList';

describe('OrderCartItemList', () => {
  it('should render successfully', () => {
    const { container } = render(<OrderCartItemList />);
    expect(container).toBeTruthy();
  });
});
