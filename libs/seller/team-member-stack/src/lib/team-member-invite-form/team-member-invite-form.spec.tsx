import { render } from '@testing-library/react';

import TeamMemberInviteForm from './team-member-invite-form';

describe('TeamMemberInviteForm', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<TeamMemberInviteForm />);
    expect(baseElement).toBeTruthy();
  });
});
