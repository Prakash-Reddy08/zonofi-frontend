import { render } from '@testing-library/react';

import ReportSearchCard from './reports-search-card';

describe('ReportSearchCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ReportSearchCard />);
    expect(baseElement).toBeTruthy();
  });
});
