import { render } from '@testing-library/react';

import UserCreationButton from './user-creation-button';

describe('UserCreationButton', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<UserCreationButton />);
    expect(baseElement).toBeTruthy();
  });
});
