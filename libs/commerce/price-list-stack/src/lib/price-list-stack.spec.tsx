import { render } from '@testing-library/react';

import PriceListStack from './price-list-table';

describe('PriceListStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PriceListStack />);
    expect(baseElement).toBeTruthy();
  });
});
