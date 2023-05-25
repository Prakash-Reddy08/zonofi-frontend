import { render } from '@testing-library/react';

import DateRangeCalendar from './date-range-calendar';

describe('DateRangeCalendar', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<DateRangeCalendar />);
    expect(baseElement).toBeTruthy();
  });
});
