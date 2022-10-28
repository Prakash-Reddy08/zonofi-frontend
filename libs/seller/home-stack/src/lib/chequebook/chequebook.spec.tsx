import { render } from '@testing-library/react';

import Chequebook from './chequebook';

describe('Chequebook', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<Chequebook />);
    expect(baseElement).toBeTruthy();
  });
});
