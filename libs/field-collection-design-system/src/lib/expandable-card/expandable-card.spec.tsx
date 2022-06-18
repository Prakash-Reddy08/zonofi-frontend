import React from 'react';
import { render } from '@testing-library/react-native';

import ExpandableCard from './expandable-card';

describe('ExpandableCard', () => {
  it('should render successfully', () => {
    const { container } = render(<ExpandableCard />);
    expect(container).toBeTruthy();
  });
});
