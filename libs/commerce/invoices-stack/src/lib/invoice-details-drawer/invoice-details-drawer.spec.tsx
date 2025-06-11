import { render } from '@testing-library/react';

import InvoiceDetailsDrawer from './invoice-details-drawer';

describe('InvoiceDetailsDrawer', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<InvoiceDetailsDrawer />);
    expect(baseElement).toBeTruthy();
  });
});
