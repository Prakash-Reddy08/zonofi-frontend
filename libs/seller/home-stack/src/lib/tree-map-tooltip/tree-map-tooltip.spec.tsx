import React from 'react';
import { render } from '@testing-library/react-native';

import TreeMapTooltip from './tree-map-tooltip';

describe('TreeMapTooltip', () => {
  it('should render successfully', () => {
    const { container } = render(<TreeMapTooltip />);
    expect(container).toBeTruthy();
  });
});
