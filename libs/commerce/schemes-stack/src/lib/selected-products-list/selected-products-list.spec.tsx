import { render } from '@testing-library/react';

import SelectedProductsList from './selected-products-list';

describe('SelectedProductsList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SelectedProductsList />);
    expect(baseElement).toBeTruthy();
  });
});
