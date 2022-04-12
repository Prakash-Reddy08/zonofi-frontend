import { render } from '@testing-library/react';

import Cashback from './cashback';

describe('Cashback', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<Cashback />);
    expect(baseElement).toBeTruthy();
  });
});
