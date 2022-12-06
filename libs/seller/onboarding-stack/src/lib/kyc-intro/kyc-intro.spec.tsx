import { render } from '@testing-library/react';

import KycIntro from './kyc-intro';

describe('KycIntro', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<KycIntro />);
    expect(baseElement).toBeTruthy();
  });
});
