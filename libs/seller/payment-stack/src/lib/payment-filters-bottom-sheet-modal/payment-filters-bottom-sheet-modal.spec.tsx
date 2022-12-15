import { render } from '@testing-library/react';

import PaymentFiltersBottomSheetModal from './payment-filters-bottom-sheet-modal';

describe('PaymentFiltersBottomSheetModal', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PaymentFiltersBottomSheetModal />);
    expect(baseElement).toBeTruthy();
  });
});
