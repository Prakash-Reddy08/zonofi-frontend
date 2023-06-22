import { render } from '@testing-library/react';

import CustomerListActions from './customer-list-actions';

describe('CustomerListActions', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CustomerListActions />);
    expect(baseElement).toBeTruthy();
  });
});
