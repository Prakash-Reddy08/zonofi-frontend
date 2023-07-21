import { render } from '@testing-library/react';

import AvatarNameStatus from './avatar-name-status';

describe('AvatarNameStatus', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<AvatarNameStatus />);
    expect(baseElement).toBeTruthy();
  });
});
