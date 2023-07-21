import React from 'react';
import { render } from '@testing-library/react-native';

import { Modal } from './modal';

describe('Modal', () => {
  it('should render successfully', () => {
    const { container } = render(<Modal />);
    expect(container).toBeTruthy();
  });
});
