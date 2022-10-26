import React from 'react';
import { render } from '@testing-library/react-native';

import Avatar from './avatar';

describe('Avatar', () => {
  it('should render successfully', () => {
    const { container } = render(<Avatar />);
    expect(container).toBeTruthy();
  });
});
