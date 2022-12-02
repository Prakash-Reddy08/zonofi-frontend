import { render } from '@testing-library/react';

import KycDetailsConfirmation from './kyc-details-confirmation';

describe('KycDetailsConfirmation', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<KycDetailsConfirmation />);
    expect(baseElement).toBeTruthy();
  });
});
