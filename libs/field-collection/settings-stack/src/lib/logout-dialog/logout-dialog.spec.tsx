import { render } from '@testing-library/react';

import LogoutDialog from './logout-dialog';

describe('LogoutDialog', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<LogoutDialog />);
    expect(baseElement).toBeTruthy();
  });
});
