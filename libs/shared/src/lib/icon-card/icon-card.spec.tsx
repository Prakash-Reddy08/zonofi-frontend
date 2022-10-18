import React from 'react';
import { render } from '@testing-library/react-native';

import IconCard from './icon-card';

describe('IconCard', () => {
  it('should render successfully', () => {
    const { container } = render(<IconCard />);
    expect(container).toBeTruthy();
  });
});
