import { render } from '@testing-library/react';

import CartAccordian from './cart-accordian';

describe('CartAccordian', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CartAccordian />);
    expect(baseElement).toBeTruthy();
  });
});
