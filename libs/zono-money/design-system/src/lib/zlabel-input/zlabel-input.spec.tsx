import React from 'react';
import { render } from '@testing-library/react-native';

import ZlabelInput from './zlabel-input';

describe('ZlabelInput', () => {
  it('should render successfully', () => {
    const { container } = render(<ZlabelInput />);
    expect(container).toBeTruthy();
  });
});
