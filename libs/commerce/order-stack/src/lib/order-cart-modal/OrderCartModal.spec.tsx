import React from 'react';
import { render } from '@testing-library/react-native';

import OrderCartModal from './OrderCartModal';

describe('OrderCartModal', () => {
  it('should render successfully', () => {
    const { container } = render(<OrderCartModal />);
    expect(container).toBeTruthy();
  });
});
