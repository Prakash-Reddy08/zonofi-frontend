import { render } from '@testing-library/react';

import CreateProductSteps from './create-product-steps';

describe('CreateProductSteps', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CreateProductSteps />);
    expect(baseElement).toBeTruthy();
  });
});
