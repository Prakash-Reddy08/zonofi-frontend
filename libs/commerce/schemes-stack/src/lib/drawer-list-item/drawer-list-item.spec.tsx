import { render } from '@testing-library/react';

import DrawerListItem from './drawer-list-item';

describe('DrawerListItem', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<DrawerListItem />);
    expect(baseElement).toBeTruthy();
  });
});
