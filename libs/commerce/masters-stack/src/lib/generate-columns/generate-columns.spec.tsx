import { render } from '@testing-library/react';

import GenerateColumns from './generate-columns';

describe('GenerateColumns', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<GenerateColumns />);
    expect(baseElement).toBeTruthy();
  });
});
