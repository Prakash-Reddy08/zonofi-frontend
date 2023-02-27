import { render } from '@testing-library/react';

import CustomerList from './customer-list';

describe('CustomerList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CustomerList />);
    expect(baseElement).toBeTruthy();
  });
});
