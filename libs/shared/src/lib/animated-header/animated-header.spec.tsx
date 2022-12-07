import { render } from '@testing-library/react';

import AnimatedHeader from './animated-header';

describe('AnimatedHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<AnimatedHeader />);
    expect(baseElement).toBeTruthy();
  });
});
