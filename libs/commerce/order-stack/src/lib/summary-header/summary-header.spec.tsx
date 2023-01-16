import { render } from '@testing-library/react';

import SummaryHeader from './summary-header';

describe('SummaryHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SummaryHeader />);
    expect(baseElement).toBeTruthy();
  });
});
