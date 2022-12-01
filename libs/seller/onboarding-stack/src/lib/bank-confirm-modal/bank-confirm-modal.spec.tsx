import { render } from '@testing-library/react';

import BankConfirmModal from './bank-confirm-modal';

describe('BankConfirmModal', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<BankConfirmModal />);
    expect(baseElement).toBeTruthy();
  });
});
