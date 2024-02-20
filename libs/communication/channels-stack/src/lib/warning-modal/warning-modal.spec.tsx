import { render } from '@testing-library/react';

import WarningModal from './warning-modal';

describe('WarningModal', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<WarningModal />);
    expect(baseElement).toBeTruthy();
  });
});
