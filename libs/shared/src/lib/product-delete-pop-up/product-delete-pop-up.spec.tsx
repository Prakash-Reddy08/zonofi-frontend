import { render } from '@testing-library/react';

import { ProductDeletePopUp } from './product-delete-pop-up';

describe('ProductDeletePopUp', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ProductDeletePopUp />);
    expect(baseElement).toBeTruthy();
  });
});
