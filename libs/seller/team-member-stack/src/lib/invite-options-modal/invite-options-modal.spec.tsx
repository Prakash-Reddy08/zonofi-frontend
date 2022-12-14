import { render } from '@testing-library/react';

import InviteOptionsModal from './invite-options-modal';

describe('InviteOptionsModal', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<InviteOptionsModal />);
    expect(baseElement).toBeTruthy();
  });
});
