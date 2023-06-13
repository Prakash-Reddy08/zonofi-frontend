import { render } from '@testing-library/react';

import SearchBarPopUP from './search-bar-pop-up';

describe('DrawerHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SearchBarPopUP />);
    expect(baseElement).toBeTruthy();
  });
});
