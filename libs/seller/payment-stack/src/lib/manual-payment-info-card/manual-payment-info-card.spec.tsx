import { render } from '@testing-library/react';

import ManualPaymentInfoCard from './manual-payment-info-card';

describe('ManualPaymentInfoCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ManualPaymentInfoCard />);
    expect(baseElement).toBeTruthy();
  });
});
