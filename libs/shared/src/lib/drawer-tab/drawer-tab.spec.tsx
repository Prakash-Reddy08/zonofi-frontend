import { render } from '@testing-library/react';

import DrawerTab from './drawer-tab';

describe('DrawerTab', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<DrawerTab />);
    expect(baseElement).toBeTruthy();
  });
});
