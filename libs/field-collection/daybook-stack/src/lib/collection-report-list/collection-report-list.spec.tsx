import React from 'react';
import { render } from '@testing-library/react-native';

import CollectionReportList from './collection-report-list';

describe('CollectionReportList', () => {
  it('should render successfully', () => {
    const { container } = render(<CollectionReportList />);
    expect(container).toBeTruthy();
  });
});
