import React from 'react';
import { render } from '@testing-library/react-native';

import ItemRouteList from './item-route-list';

describe('ItemRouteList', () => {
  it('should render successfully', () => {
    const { container } = render(<ItemRouteList />);
    expect(container).toBeTruthy();
  });
});
