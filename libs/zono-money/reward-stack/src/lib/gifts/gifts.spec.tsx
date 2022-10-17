import { render } from '@testing-library/react';

import Gifts from './gifts';

describe('Gifts', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<Gifts />);
    expect(baseElement).toBeTruthy();
  });
});
