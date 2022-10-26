import { render } from '@testing-library/react';

import ChequebookDateRangeTab from './chequebook-date-range-tab';

describe('ChequebookDateRangeTab', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ChequebookDateRangeTab />);
    expect(baseElement).toBeTruthy();
  });
});
