import { render } from '@testing-library/react';

import InvoiceStatusTags from './invoice-status-tags';

describe('InvoiceStatusTags', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<InvoiceStatusTags />);
    expect(baseElement).toBeTruthy();
  });
});
