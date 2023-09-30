import { render } from '@testing-library/react';

import GetStartedImageCard from './get-started-image-card';

describe('GetStartedImageCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<GetStartedImageCard />);
    expect(baseElement).toBeTruthy();
  });
});
