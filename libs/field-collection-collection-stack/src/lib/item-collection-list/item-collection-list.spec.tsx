import React from 'react';
import { render } from '@testing-library/react-native';

import ItemCollectionList from './item-collection-list';

describe('ItemCollectionList', () => {
  it('should render successfully', () => {
    const { container } = render(<ItemCollectionList />);
    expect(container).toBeTruthy();
  });
});
