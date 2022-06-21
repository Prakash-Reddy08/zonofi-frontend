import { render } from '@testing-library/react';

import FieldCollectionPaymentStack from './field-collection-payment-stack';

describe('FieldCollectionPaymentStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<FieldCollectionPaymentStack />);
    expect(baseElement).toBeTruthy();
  });
});
