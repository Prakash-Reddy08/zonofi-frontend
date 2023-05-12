import { render } from '@testing-library/react';

import FirmStepHeader from './firm-step-header';

describe('FirmStepHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<FirmStepHeader />);
    expect(baseElement).toBeTruthy();
  });
});
