import { render } from '@testing-library/react';

import ProductOtherDetails from './product-other-details';

describe('ProductOtherDetails', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ProductOtherDetails />);
    expect(baseElement).toBeTruthy();
  });
});
