import { render } from '@testing-library/react';

import FirmLocationBottomSheet from './firm-location-bottom-sheet';

describe('FirmLocationBottomSheet', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<FirmLocationBottomSheet />);
    expect(baseElement).toBeTruthy();
  });
});
