import { render } from '@testing-library/react';

import ProductMappingList from './product-mapping-list';

describe('ProductMappingList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ProductMappingList />);
    expect(baseElement).toBeTruthy();
  });
});
