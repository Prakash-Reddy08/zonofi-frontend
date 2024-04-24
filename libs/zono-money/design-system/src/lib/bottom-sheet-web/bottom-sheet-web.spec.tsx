import { render } from '@testing-library/react';

import BottomSheetWeb from './bottom-sheet-web';

describe('BottomSheetWeb', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<BottomSheetWeb />);
    expect(baseElement).toBeTruthy();
  });
});
