import { render } from '@testing-library/react';

import PoOrdersList from './po-orders-list';

describe('PoOrdersList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PoOrdersList />);
    expect(baseElement).toBeTruthy();
  });
});
