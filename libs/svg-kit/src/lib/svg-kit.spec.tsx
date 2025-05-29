import { render } from '@testing-library/react';

import SvgKit from './svg-kit';

describe('SvgKit', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SvgKit />);
    expect(baseElement).toBeTruthy();
  });
});
