import { render } from '@testing-library/react';

import CustomSvg from './custom-svg';

describe('CustomSvg', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CustomSvg />);
    expect(baseElement).toBeTruthy();
  });
});
