import React from 'react';
import { render } from '@testing-library/react-native';

import ReportHeader from './report-header';

describe('ReportHeader', () => {
  it('should render successfully', () => {
    const { container } = render(<ReportHeader />);
    expect(container).toBeTruthy();
  });
});
