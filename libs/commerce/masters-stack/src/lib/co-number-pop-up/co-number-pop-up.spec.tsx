import { render } from '@testing-library/react';

import { CONumberPopUp } from './co-number-pop-up';

describe('CONumberPopUp', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CONumberPopUp />);
    expect(baseElement).toBeTruthy();
  });
});
