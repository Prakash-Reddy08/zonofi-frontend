import { render } from '@testing-library/react';

import PaginationDropDown from './pagination-drop-down';

describe('PaginationDropDown', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PaginationDropDown />);
    expect(baseElement).toBeTruthy();
  });
});
