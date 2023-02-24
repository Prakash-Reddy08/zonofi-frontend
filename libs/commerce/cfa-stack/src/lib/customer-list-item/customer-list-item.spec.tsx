import { render } from '@testing-library/react';

import CustomerListItem from './customer-list-item';

describe('CustomerListItem', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CustomerListItem />);
    expect(baseElement).toBeTruthy();
  });
});
