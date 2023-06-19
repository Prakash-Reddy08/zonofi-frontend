import { render } from '@testing-library/react';

import DeleteWarningModal from './delete-warning-modal';

describe('DeleteWarningModal', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<DeleteWarningModal />);
    expect(baseElement).toBeTruthy();
  });
});
