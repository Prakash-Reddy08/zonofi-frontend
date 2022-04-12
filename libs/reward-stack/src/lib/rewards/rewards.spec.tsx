import { render } from '@testing-library/react';

import Rewards from './rewards';

describe('Rewards', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<Rewards />);
    expect(baseElement).toBeTruthy();
  });
});
