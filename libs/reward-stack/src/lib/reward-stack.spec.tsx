import { render } from '@testing-library/react';

import RewardStack from './reward-stack';

describe('RewardStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<RewardStack />);
    expect(baseElement).toBeTruthy();
  });
});
