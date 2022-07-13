import React from 'react';
import { render } from '@testing-library/react-native';

import SearchBar from './search-bar';

describe('SearchBar', () => {
  it('should render successfully', () => {
    const { container } = render(<SearchBar />);
    expect(container).toBeTruthy();
  });
});
