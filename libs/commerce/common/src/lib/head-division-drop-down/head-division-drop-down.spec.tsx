import { render } from '@testing-library/react';

import HeadDivisionDropDown from './head-division-drop-down';

describe('HeadDivisionDropDown', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<HeadDivisionDropDown />);
    expect(baseElement).toBeTruthy();
  });
});
