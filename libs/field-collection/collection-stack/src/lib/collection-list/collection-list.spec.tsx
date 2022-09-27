import React from 'react';
import { render } from '@testing-library/react-native';

import CollectionList from './collection-list';

describe('CollectionList', () => {
  it('should render successfully', () => {
    const { container } = render(<CollectionList />);
    expect(container).toBeTruthy();
  });
});
