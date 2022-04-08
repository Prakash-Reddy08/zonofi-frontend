import { render } from '@testing-library/react';

import ProfileStack from './profile-stack';

describe('ProfileStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ProfileStack />);
    expect(baseElement).toBeTruthy();
  });
});
