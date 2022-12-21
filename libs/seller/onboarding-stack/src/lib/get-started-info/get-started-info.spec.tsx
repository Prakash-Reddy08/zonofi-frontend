import { render } from '@testing-library/react';

import GetStartedInfo from './get-started-info';

describe('GetStartedInfo', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<GetStartedInfo />);
    expect(baseElement).toBeTruthy();
  });
});
