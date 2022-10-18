import React from 'react';
import { render } from '@testing-library/react-native';

import TreeMap from './tree-map';

describe('TreeMap', () => {
  it('should render successfully', () => {
    const { container } = render(<TreeMap />);
    expect(container).toBeTruthy();
  });
});
