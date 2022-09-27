import React from 'react';
import { render } from '@testing-library/react-native';

import ItemCollectionReportList from './item-collection-report-list';

describe('ItemCollectionReportList', () => {
  it('should render successfully', () => {
    const { container } = render(<ItemCollectionReportList />);
    expect(container).toBeTruthy();
  });
});
