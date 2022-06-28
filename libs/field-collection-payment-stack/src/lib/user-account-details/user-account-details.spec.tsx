import { render } from '@testing-library/react';

import UserAccountDetails from './user-account-details';

describe('UserAccountDetails', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<UserAccountDetails />);
    expect(baseElement).toBeTruthy();
  });
});
