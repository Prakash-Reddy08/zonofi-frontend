import { render } from '@testing-library/react';

import TeamMemberItem from './team-member-item';

describe('TeamMemberItem', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<TeamMemberItem />);
    expect(baseElement).toBeTruthy();
  });
});
