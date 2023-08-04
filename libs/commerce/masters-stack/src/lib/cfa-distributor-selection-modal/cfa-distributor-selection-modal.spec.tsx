import { render } from '@testing-library/react';

import CfaDistributorSelectionModal from './cfa-distributor-selection-modal';

describe('CfaSelectionModal', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CfaDistributorSelectionModal />);
    expect(baseElement).toBeTruthy();
  });
});
