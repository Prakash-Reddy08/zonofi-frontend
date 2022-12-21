import { render } from '@testing-library/react';

import InvoiceItem from './invoice-item';

describe('InvoiceItem', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<InvoiceItem />);
    expect(baseElement).toBeTruthy();
  });
});
