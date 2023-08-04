import { render } from '@testing-library/react';

import SuccessModal from './success-modal';

describe('SuccessModal', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SuccessModal />);
    expect(baseElement).toBeTruthy();
  });
});
