import { render } from '@testing-library/react';

import ReturnDetailsSummary from './return-details-summary';

describe('ReturnDetailsSummary', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ReturnDetailsSummary />);
    expect(baseElement).toBeTruthy();
  });
});
