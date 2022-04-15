import React from 'react';
import { render } from '@testing-library/react-native';

import PaymentErrorBottomSheetModal from './payment-error-bottom-sheet-modal';

describe('PaymentErrorBottomSheetModal', () => {
  it('should render successfully', () => {
    const { container } = render(<PaymentErrorBottomSheetModal />);
    expect(container).toBeTruthy();
  });
});
