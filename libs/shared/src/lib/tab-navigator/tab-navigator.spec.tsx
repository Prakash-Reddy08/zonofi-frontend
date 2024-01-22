import { render } from '@testing-library/react';

import TabNavigator from './tab-navigator';

describe('TabNavigator', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<TabNavigator />);
    expect(baseElement).toBeTruthy();
  });
});
