import { render } from '@testing-library/react';

import ReportList from './report-list';

describe('ReportList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ReportList />);
    expect(baseElement).toBeTruthy();
  });
});
