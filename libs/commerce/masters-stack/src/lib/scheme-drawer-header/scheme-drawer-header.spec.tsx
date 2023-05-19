import { render } from '@testing-library/react';

import SchemeDrawerHeader from './scheme-drawer-header';

describe('SchemeDrawerHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SchemeDrawerHeader />);
    expect(baseElement).toBeTruthy();
  });
});
