import React from 'react';
import { render } from '@testing-library/react-native';

import IconInfoCard from './icon-info-card';

describe('IconInfoCard', () => {
  it('should render successfully', () => {
    const { container } = render(<IconInfoCard />);
    expect(container).toBeTruthy();
  });
});
