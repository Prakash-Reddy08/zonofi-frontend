import React from 'react';
import { render } from '@testing-library/react-native';

import CollectionHeader from './collection-header';

describe('CollectionHeader', () => {
  it('should render successfully', () => {
    const { container } = render(<CollectionHeader />);
    expect(container).toBeTruthy();
  });
});
