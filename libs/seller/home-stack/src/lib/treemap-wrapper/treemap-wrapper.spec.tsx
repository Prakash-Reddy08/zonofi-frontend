import React from 'react';
import { render } from '@testing-library/react-native';

import TreemapWrapper from './treemap-wrapper';

describe('TreemapWrapper', () => {
  it('should render successfully', () => {
    const { container } = render(<TreemapWrapper />);
    expect(container).toBeTruthy();
  });
});
