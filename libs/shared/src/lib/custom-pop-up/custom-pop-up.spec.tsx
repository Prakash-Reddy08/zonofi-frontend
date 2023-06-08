import { render } from '@testing-library/react';

import CustomPopUp from './custom-pop-up';

describe('CustomPopUp', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CustomPopUp />);
    expect(baseElement).toBeTruthy();
  });
});
