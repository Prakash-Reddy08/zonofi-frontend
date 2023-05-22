import { render } from '@testing-library/react';

import FirmCreationSteps from './firm-creation-steps';

describe('FirmCreationSteps', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<FirmCreationSteps />);
    expect(baseElement).toBeTruthy();
  });
});
