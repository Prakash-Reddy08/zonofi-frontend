import React from 'react';
import { render } from '@testing-library/react-native';

import FloatingTextInput from './floating-text-input';

describe('FloatingTextInput', () => {
  it('should render successfully', () => {
    const { container } = render(<FloatingTextInput />);
    expect(container).toBeTruthy();
  });
});
