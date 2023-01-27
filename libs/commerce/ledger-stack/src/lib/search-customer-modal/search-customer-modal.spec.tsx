import { render } from '@testing-library/react';

import SearchCustomerModal from './search-customer-modal';

describe('SearchCustomerModal', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SearchCustomerModal />);
    expect(baseElement).toBeTruthy();
  });
});
