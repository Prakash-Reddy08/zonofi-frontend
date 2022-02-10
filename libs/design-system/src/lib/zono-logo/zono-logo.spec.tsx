import React from 'react';
import { render } from '@testing-library/react-native';

import ZonoLogo from './zono-logo';

describe('ZonoLogo', () => {
  it('should render successfully', () => {
    const { container } = render(<ZonoLogo />);
    expect(container).toBeTruthy();
  });
});
