import { render } from '@testing-library/react';

import PrincipalInviteInfo from './principal-invite-info';

describe('PrincipalInviteInfo', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PrincipalInviteInfo />);
    expect(baseElement).toBeTruthy();
  });
});
