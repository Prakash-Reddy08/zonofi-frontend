import { render } from '@testing-library/react';

import ProductsModal from './products-modal';

describe('ProductsModal', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ProductsModal />);
    expect(baseElement).toBeTruthy();
  });
});
