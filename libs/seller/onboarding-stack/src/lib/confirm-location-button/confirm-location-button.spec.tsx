import { render } from '@testing-library/react';

import ConfirmLocationButton from './confirm-location-button';

describe('ConfirmLocationButton', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ConfirmLocationButton />);
    expect(baseElement).toBeTruthy();
  });
});
