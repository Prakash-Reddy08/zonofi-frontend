import { render } from '@testing-library/react';

import UserSignature from './user-signature';

describe('UserSignature', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<UserSignature />);
    expect(baseElement).toBeTruthy();
  });
});
