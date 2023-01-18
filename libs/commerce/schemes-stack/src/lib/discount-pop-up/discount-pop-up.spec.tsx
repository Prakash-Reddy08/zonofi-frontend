import { render } from '@testing-library/react';

import DiscountPopUp from './discount-pop-up';

describe('DiscountPopUp', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<DiscountPopUp />);
    expect(baseElement).toBeTruthy();
  });
});
