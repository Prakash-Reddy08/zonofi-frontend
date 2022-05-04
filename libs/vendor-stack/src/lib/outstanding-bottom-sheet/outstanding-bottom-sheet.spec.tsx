import { render } from '@testing-library/react';

import OutstandingBottomSheet from './outstanding-bottom-sheet';

describe('OutstandingBottomSheet', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<OutstandingBottomSheet />);
    expect(baseElement).toBeTruthy();
  });
});
