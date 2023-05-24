import { render } from '@testing-library/react';

import CustomersGroupsList from './customers-groups-list';

describe('CustomersGroupsList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CustomersGroupsList />);
    expect(baseElement).toBeTruthy();
  });
});
