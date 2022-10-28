import React from 'react';
import { render } from '@testing-library/react-native';

import HeaderSubheader from './header-subheader';

describe('HeaderSubheader', () => {
  it('should render successfully', () => {
    const { container } = render(<HeaderSubheader />);
    expect(container).toBeTruthy();
  });
});
