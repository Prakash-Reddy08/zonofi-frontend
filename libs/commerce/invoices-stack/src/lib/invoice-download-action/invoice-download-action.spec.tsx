import { render } from '@testing-library/react';

import InvoiceDownloadAction from './invoice-download-action';

describe('InvoiceDownloadAction', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<InvoiceDownloadAction />);
    expect(baseElement).toBeTruthy();
  });
});
