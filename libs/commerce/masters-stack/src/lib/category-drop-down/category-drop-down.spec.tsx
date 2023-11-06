import { render } from '@testing-library/react';

import CategoryDropDown from './category-drop-down';

describe('CategoryDropDown', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CategoryDropDown />);
    expect(baseElement).toBeTruthy();
  });
});
