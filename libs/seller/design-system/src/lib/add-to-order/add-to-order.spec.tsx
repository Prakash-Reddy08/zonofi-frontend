import { render } from '@testing-library/react';

import AddToOrder from './add-to-order';

describe('AddToOrder', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<AddToOrder />);
    expect(baseElement).toBeTruthy();
  });
});
