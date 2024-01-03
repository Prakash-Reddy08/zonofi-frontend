import { render } from '@testing-library/react';

import AddChannelMembers from './add-channel-members';

describe('AddChannelMembers', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<AddChannelMembers />);
    expect(baseElement).toBeTruthy();
  });
});
