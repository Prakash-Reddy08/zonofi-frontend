import { render } from '@testing-library/react';

import CreateOrderDropdown from './create-order-dropdown';

describe('CreateOrderDropdown', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CreateOrderDropdown />);
    expect(baseElement).toBeTruthy();
  });
});
