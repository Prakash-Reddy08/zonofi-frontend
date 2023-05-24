import { render } from '@testing-library/react';

import OnboardingForm from './onboarding-form';

describe('OnboardingForm', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<OnboardingForm />);
    expect(baseElement).toBeTruthy();
  });
});
