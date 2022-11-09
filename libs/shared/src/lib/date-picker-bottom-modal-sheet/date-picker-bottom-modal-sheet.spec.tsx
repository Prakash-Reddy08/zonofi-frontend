import { render } from '@testing-library/react';

import DatePickerBottomModalSheet from './date-picker-bottom-modal-sheet';

describe('DatePickerBottomModalSheet', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<DatePickerBottomModalSheet />);
    expect(baseElement).toBeTruthy();
  });
});
