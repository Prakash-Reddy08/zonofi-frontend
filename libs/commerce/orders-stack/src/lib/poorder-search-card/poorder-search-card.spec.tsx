import { render } from '@testing-library/react';

import PoorderSearchCard from './poorder-search-card';

describe('PoorderSearchCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PoorderSearchCard />);
    expect(baseElement).toBeTruthy();
  });
});
