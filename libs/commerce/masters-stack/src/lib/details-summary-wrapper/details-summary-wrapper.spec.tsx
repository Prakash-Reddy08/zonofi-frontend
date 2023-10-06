import { render } from '@testing-library/react';

import DetailsSummaryWrapper from './details-summary-wrapper';

describe('DetailsSummaryWrapper', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<DetailsSummaryWrapper />);
    expect(baseElement).toBeTruthy();
  });
});
