import { render } from '@testing-library/react';

import ProductFeaturesItem from './product-features-item';

describe('ProductFeaturesItem', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ProductFeaturesItem />);
    expect(baseElement).toBeTruthy();
  });
});
