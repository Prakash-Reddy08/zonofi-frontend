import { render } from '@testing-library/react';

import SummaryCardHeader from './summary-card-header';

describe('SummaryCardHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SummaryCardHeader />);
    expect(baseElement).toBeTruthy();
  });
});
