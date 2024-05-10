import { render } from '@testing-library/react';

import DivisionSearchCard from './division-search-card';

describe('DivisionSearchCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<DivisionSearchCard />);
    expect(baseElement).toBeTruthy();
  });
});
