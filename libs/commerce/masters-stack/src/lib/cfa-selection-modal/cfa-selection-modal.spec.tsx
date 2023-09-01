import { render } from '@testing-library/react';

import CfaSelectionModal from './cfa-selection-modal';

describe('CfaSelectionModal', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CfaSelectionModal />);
    expect(baseElement).toBeTruthy();
  });
});
