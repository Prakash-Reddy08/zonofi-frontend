import React from 'react';
import { render } from '@testing-library/react-native';

import RouteList from './route-list';

describe('RouteList', () => {
  it('should render successfully', () => {
    const { container } = render(<RouteList />);
    expect(container).toBeTruthy();
  });
});
