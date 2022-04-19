import { render } from '@testing-library/react';

import AddVendorButton from './add-vendor-button';

describe('AddVendorButton', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<AddVendorButton />);
    expect(baseElement).toBeTruthy();
  });
});
