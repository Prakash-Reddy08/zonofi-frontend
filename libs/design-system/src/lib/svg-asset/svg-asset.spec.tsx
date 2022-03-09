import React from 'react';
import { render } from '@testing-library/react-native';

import SvgAsset from './svg-asset';

describe('SvgAsset', () => {
  it('should render successfully', () => {
    const { container } = render(<SvgAsset />);
    expect(container).toBeTruthy();
  });
});
