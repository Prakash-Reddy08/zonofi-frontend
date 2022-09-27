import { render } from '@testing-library/react';

import Receipt from './receipt';

describe('Receipt', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<Receipt />);
    expect(baseElement).toBeTruthy();
  });
});
