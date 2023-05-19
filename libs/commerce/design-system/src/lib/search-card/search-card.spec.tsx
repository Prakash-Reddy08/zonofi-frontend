import { render } from '@testing-library/react';

import SearchCard from './search-card';

describe('SearchCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SearchCard />);
    expect(baseElement).toBeTruthy();
  });
});
