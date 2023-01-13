import { render } from '@testing-library/react';

import SelectDropDown from './select-drop-down';

describe('SelectDropDown', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SelectDropDown />);
    expect(baseElement).toBeTruthy();
  });
});
