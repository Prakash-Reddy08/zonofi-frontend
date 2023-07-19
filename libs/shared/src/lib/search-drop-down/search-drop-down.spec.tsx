import { render } from '@testing-library/react';

import SearchDropDown from './search-drop-down';

describe('SearchDropDown', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SearchDropDown />);
    expect(baseElement).toBeTruthy();
  });
});
