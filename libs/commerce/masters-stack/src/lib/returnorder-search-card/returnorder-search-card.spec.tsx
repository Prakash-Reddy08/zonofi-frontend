import { render } from '@testing-library/react';

import ReturnorderSearchCard from './returnorder-search-card';

describe('ReturnorderSearchCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ReturnorderSearchCard />);
    expect(baseElement).toBeTruthy();
  });
});
