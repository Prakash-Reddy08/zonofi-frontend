import React from 'react';
import { render } from '@testing-library/react-native';

import SliceDiceMap from './slice-dice-map';

describe('SliceDiceMap', () => {
  it('should render successfully', () => {
    const { container } = render(<SliceDiceMap />);
    expect(container).toBeTruthy();
  });
});
