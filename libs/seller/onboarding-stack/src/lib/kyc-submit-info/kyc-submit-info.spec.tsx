import { render } from '@testing-library/react';

import KycSubmitInfo from './kyc-submit-info';

describe('KycSubmitInfo', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<KycSubmitInfo />);
    expect(baseElement).toBeTruthy();
  });
});
