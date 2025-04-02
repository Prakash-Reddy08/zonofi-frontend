import { render } from '@testing-library/react';

import DataRangeCalendar from './data-range-calendar';

describe('DataRangeCalendar', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<DataRangeCalendar />);
    expect(baseElement).toBeTruthy();
  });
});
