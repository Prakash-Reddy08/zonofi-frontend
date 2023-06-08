import { render } from '@testing-library/react';

import SchemeDetailsSection from './scheme-details-section';

describe('SchemeDetailsSection', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SchemeDetailsSection />);
    expect(baseElement).toBeTruthy();
  });
});
