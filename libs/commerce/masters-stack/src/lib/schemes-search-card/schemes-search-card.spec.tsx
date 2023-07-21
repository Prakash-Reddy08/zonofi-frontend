import { render } from '@testing-library/react';

import SchemesSearchCard from './schemes-search-card';

describe('SchemesSearchCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SchemesSearchCard />);
    expect(baseElement).toBeTruthy();
  });
});
