import { render } from '@testing-library/react';

import ProductCfaList from './product-cfa-list';

describe('ProductCfaList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ProductCfaList />);
    expect(baseElement).toBeTruthy();
  });
});
