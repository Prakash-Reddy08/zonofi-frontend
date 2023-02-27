import { render } from '@testing-library/react';

import TeamMemberList from './team-member-list';

describe('TeamMemberList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<TeamMemberList />);
    expect(baseElement).toBeTruthy();
  });
});
