import { render } from '@testing-library/react';

import InviteInfo from './invite-info';

describe('InviteInfo', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<InviteInfo />);
    expect(baseElement).toBeTruthy();
  });
});
