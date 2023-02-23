import { render } from '@testing-library/react';

import PaymentInfoList from './payment-info-list';

describe('PaymentInfoList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PaymentInfoList />);
    expect(baseElement).toBeTruthy();
  });
});
