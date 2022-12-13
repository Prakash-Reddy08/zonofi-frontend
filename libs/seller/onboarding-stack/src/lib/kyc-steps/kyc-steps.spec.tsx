import { render } from '@testing-library/react';

import KycSteps from './kyc-steps';

describe('KycSteps', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<KycSteps />);
    expect(baseElement).toBeTruthy();
  });
});
