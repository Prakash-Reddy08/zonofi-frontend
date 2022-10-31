import { render } from '@testing-library/react';

import FiltersBottomSheetModal from './filters-bottom-sheet-modal';

describe('FiltersBottomSheetModal', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<FiltersBottomSheetModal />);
    expect(baseElement).toBeTruthy();
  });
});
