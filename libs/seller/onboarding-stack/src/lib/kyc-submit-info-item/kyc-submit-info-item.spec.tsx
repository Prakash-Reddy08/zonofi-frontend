import { render } from '@testing-library/react';

import KycSubmitInfoItem from './kyc-submit-info-item';

describe('KycSubmitInfoItem', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<KycSubmitInfoItem />);
    expect(baseElement).toBeTruthy();
  });
});
