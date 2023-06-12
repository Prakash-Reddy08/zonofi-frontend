import { render } from '@testing-library/react';

import SummaryCard from './summary-card';

describe('SummaryCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SummaryCard />);
    expect(baseElement).toBeTruthy();
  });
});
