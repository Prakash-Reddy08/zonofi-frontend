import React from 'react';
import { render } from '@testing-library/react-native';

import LinkedWorkspaceBottomModalSheet from './linked-workspace-bottom-modal-sheet';

describe('LinkedWorkspaceBottomModalSheet', () => {
  it('should render successfully', () => {
    const { container } = render(<LinkedWorkspaceBottomModalSheet />);
    expect(container).toBeTruthy();
  });
});
