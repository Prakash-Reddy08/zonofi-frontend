import { render } from '@testing-library/react';

import ProductEditDetails from './product-edit-details';

describe('ProductEditDetails', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ProductEditDetails />);
    expect(baseElement).toBeTruthy();
  });
});
