import { render } from '@testing-library/react';

import Simulator from './simulator';

describe('Simulator', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<Simulator />);
    expect(baseElement).toBeTruthy();
  });
});
