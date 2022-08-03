import { render } from '@testing-library/react';

import ProfileInfoCard from './profile-info-card';

describe('ProfileInfoCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ProfileInfoCard />);
    expect(baseElement).toBeTruthy();
  });
});
