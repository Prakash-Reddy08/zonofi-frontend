import { render } from '@testing-library/react';

import KycDetailsConfirmationField from './kyc-details-confirmation-field';

describe('KycDetailsConfirmationField', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<KycDetailsConfirmationField />);
    expect(baseElement).toBeTruthy();
  });
});
