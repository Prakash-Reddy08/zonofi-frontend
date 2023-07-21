import { render } from '@testing-library/react';

import SmartFilterSearchBar from './smart-filter-search-bar';

describe('SmartFilterSearchBar', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SmartFilterSearchBar />);
    expect(baseElement).toBeTruthy();
  });
});
