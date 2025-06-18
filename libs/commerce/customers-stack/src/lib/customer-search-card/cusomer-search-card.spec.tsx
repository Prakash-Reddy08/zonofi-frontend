import { render } from '@testing-library/react';

import CustomerSearchCard from './customer-search-card';

describe('CustomerSearchCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CustomerSearchCard />);
    expect(baseElement).toBeTruthy();
  });
});
