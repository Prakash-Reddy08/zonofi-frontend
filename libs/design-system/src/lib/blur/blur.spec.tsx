import { render } from '@testing-library/react';

import Blur from './blur';

describe('Blur', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<Blur />);
    expect(baseElement).toBeTruthy();
  });
});
