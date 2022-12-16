import { render } from '@testing-library/react';

import SellerTeamMemberStack from './seller-team-member-stack';

describe('SellerTeamMemberStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SellerTeamMemberStack />);
    expect(baseElement).toBeTruthy();
  });
});
