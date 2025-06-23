import { render } from '@testing-library/react';

import InvoiceDetailsSection from './invoice-details-section';

describe('InvoiceDetailsSection', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<InvoiceDetailsSection />);
    expect(baseElement).toBeTruthy();
  });
});
