import { render } from '@testing-library/react';

import PaymentCollectionButton from './payment-collection-button';

describe('PaymentCollectionButton', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PaymentCollectionButton />);
    expect(baseElement).toBeTruthy();
  });
});
