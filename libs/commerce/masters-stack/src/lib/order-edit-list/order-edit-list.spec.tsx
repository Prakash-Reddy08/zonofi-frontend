import { render } from '@testing-library/react';

import OrderEditList from './order-edit-list';

describe('OrderEditList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<OrderEditList />);
    expect(baseElement).toBeTruthy();
  });
});
