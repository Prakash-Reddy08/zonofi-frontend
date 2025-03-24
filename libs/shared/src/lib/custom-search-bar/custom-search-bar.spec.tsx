import { render } from '@testing-library/react';

import CustomSearchBar from './custom-search-bar';

describe('CustomSearchBar', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CustomSearchBar />);
    expect(baseElement).toBeTruthy();
  });
});
