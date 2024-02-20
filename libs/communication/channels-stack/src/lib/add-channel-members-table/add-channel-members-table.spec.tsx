import { render } from '@testing-library/react';

import AddChannelMembersTable from './add-channel-members-table';

describe('AddChannelMembersTable', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<AddChannelMembersTable />);
    expect(baseElement).toBeTruthy();
  });
});
