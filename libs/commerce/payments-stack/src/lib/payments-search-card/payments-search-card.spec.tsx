import { render } from '@testing-library/react';

import { PaymentsSearchCard } from './payments-search-card';

describe('PaymentsSearchCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PaymentsSearchCard />);
    expect(baseElement).toBeTruthy();
  });
});
