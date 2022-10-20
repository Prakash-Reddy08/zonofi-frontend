import React from 'react';
import { render } from '@testing-library/react-native';

import RecordPaymentBottomModalSheet from './record-payment-bottom-modal-sheet';

describe('RecordPaymentBottomModalSheet', () => {
  it('should render successfully', () => {
    const { container } = render(<RecordPaymentBottomModalSheet />);
    expect(container).toBeTruthy();
  });
});
