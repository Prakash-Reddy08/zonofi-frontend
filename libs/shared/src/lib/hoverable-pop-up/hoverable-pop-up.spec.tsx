import { render } from '@testing-library/react';

import HoverablePopUp from './hoverable-pop-up';

describe('HoverablePopUp', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<HoverablePopUp />);
    expect(baseElement).toBeTruthy();
  });
});
