import { render } from '@testing-library/react';

import CommerceSalesTeamStack from './commerce-sales-team-stack';

describe('CommerceSalesTeamStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CommerceSalesTeamStack />);
    expect(baseElement).toBeTruthy();
  });
});
