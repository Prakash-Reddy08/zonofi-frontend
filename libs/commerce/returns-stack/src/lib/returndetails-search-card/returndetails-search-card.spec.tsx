import { render } from '@testing-library/react';

import ReturndetailsSearchCard from './returndetails-search-card';

describe('ReturndetailsSearchCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ReturndetailsSearchCard />);
    expect(baseElement).toBeTruthy();
  });
});
