import { render } from '@testing-library/react';

import CustomerListStatusTag from './customer-list-status-tag';

describe('CustomerListStatusTag', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CustomerListStatusTag />);
    expect(baseElement).toBeTruthy();
  });
});
