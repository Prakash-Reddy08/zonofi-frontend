import { render } from '@testing-library/react';

import OrderTypeTag from './order-type-tag';

describe('OrderTypeTag', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<OrderTypeTag />);
    expect(baseElement).toBeTruthy();
  });
});
