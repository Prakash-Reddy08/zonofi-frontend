import React from 'react';
import { render } from '@testing-library/react-native';

import RouteHeader from './route-header';

describe('RouteHeader', () => {
  it('should render successfully', () => {
    const { container } = render(<RouteHeader />);
    expect(container).toBeTruthy();
  });
});
