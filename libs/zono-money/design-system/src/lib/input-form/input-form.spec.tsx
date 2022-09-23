import React from 'react';
import { render } from '@testing-library/react-native';

import InputForm from './input-form';

describe('InputForm', () => {
  it('should render successfully', () => {
    const { container } = render(<InputForm />);
    expect(container).toBeTruthy();
  });
});
