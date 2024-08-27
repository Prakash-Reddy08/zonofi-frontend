import { render } from '@testing-library/react';

import DrawerWrapper from './drawer-wrapper';

describe('DrawerWrapper', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<DrawerWrapper />);
    expect(baseElement).toBeTruthy();
  });
});
