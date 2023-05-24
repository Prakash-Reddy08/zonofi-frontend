import { render } from '@testing-library/react';

import PendingInvite from './pending-invite';

describe('PrincipalInvite', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PendingInvite />);
    expect(baseElement).toBeTruthy();
  });
});
