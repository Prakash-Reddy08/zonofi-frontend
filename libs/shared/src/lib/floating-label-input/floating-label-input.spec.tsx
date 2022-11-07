import React from 'react';
import { render } from '@testing-library/react-native';

import FloatingLabelInput from './floating-label-input';

describe('FloatingLabelInput', () => {
  it('should render successfully', () => {
    const { container } = render(<FloatingLabelInput />);
    expect(container).toBeTruthy();
  });
});
