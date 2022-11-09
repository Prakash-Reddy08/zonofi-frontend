import { render } from '@testing-library/react';

import DatePickerModalData from './date-picker-modal-data';

describe('DatePickerModalData', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<DatePickerModalData />);
    expect(baseElement).toBeTruthy();
  });
});
