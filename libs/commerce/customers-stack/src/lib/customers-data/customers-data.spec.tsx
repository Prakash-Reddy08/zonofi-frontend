import { render } from '@testing-library/react';

import { CustomersData } from './customers-data';

describe('CustomersList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CustomersData />);
    expect(baseElement).toBeTruthy();
  });
});
