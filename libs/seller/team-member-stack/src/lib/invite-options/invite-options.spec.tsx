import { render } from '@testing-library/react';

import InviteOptions from './invite-options';

describe('InviteOptions', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<InviteOptions />);
    expect(baseElement).toBeTruthy();
  });
});
