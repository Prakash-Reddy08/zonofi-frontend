import { render } from '@testing-library/react';

import AddChannelMembersHeader from './add-channel-members-header';

describe('AddChannelMembersHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<AddChannelMembersHeader />);
    expect(baseElement).toBeTruthy();
  });
});
