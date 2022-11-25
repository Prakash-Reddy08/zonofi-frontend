import { render } from '@testing-library/react';

import OnboardingHeader from './onboarding-header';

describe('OnboardingHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<OnboardingHeader />);
    expect(baseElement).toBeTruthy();
  });
});
