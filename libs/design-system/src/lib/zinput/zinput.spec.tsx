import React from 'react';
import { render } from '@testing-library/react-native';

import ZInput from './zinput';

describe('ZInput', () => {
  it('should render successfully', () => {
    const { container } = render(<ZInput />);
    expect(container).toBeTruthy();
  });
});
