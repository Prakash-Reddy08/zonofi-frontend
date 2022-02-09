import { render } from '@testing-library/react';

import InvoiceList from './invoice-list';

describe('InvoiceList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<InvoiceList />);
    expect(baseElement).toBeTruthy();
  });
});
