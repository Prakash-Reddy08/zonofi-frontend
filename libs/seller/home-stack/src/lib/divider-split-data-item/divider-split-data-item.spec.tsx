import React from 'react';
import { render } from '@testing-library/react-native';

import DividerSplitDataItem from './divider-split-data-item';

describe('DividerSplitDataItem', () => {
  it('should render successfully', () => {
    const { container } = render(<DividerSplitDataItem />);
    expect(container).toBeTruthy();
  });
});
