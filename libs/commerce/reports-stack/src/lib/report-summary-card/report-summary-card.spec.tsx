import { render } from '@testing-library/react';

import ReportSummaryCard from './report-summary-card';

describe('ReportSummaryCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ReportSummaryCard />);
    expect(baseElement).toBeTruthy();
  });
});
