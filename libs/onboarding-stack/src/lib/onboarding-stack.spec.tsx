import { render } from '@testing-library/react';

import OnboardingStack from './onboarding-stack';

describe('OnboardingStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<OnboardingStack />);
    expect(baseElement).toBeTruthy();
  });
});
