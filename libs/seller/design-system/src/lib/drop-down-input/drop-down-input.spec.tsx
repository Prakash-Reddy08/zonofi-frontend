import { render } from '@testing-library/react';

import DropDownInput from './drop-down-input';

describe('DropDownInput', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<DropDownInput />);
    expect(baseElement).toBeTruthy();
  });
});
