import { render } from '@testing-library/react';

import IncrementDecrementInput from './increment-decrement-input';

describe('IncrementDecrementInput', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<IncrementDecrementInput />);
    expect(baseElement).toBeTruthy();
  });
});
