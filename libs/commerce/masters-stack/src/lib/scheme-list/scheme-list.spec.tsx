import { render } from '@testing-library/react';

import SchemeList from './scheme-list';

describe('SchemeList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SchemeList />);
    expect(baseElement).toBeTruthy();
  });
});
