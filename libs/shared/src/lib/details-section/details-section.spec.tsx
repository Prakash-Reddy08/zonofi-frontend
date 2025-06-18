import { render } from '@testing-library/react';

import ProductDetailsSection from './product-details-section';

describe('ProductDetailsSection', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ProductDetailsSection />);
    expect(baseElement).toBeTruthy();
  });
});
