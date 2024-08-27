import { render } from '@testing-library/react';

import CustomReportLayout from './custom-report-layout';

describe('CustomReportLayout', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CustomReportLayout />);
    expect(baseElement).toBeTruthy();
  });
});
