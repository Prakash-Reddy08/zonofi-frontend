import { render } from '@testing-library/react';

import SellerOnboardingStack from './seller-onboarding-stack';

describe('SellerOnboardingStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SellerOnboardingStack />);
    expect(baseElement).toBeTruthy();
  });
});
