import { render } from '@testing-library/react';

import TeamInviteSuccessInfo from './team-invite-success-info';

describe('TeamInviteSuccessInfo', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<TeamInviteSuccessInfo />);
    expect(baseElement).toBeTruthy();
  });
});
