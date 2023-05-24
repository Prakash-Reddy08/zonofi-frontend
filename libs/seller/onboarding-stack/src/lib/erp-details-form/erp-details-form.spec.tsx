import { render } from '@testing-library/react';

import ErpDetailsForm from './erp-details-form';

describe('ErpDetailsForm', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ErpDetailsForm />);
    expect(baseElement).toBeTruthy();
  });
});
