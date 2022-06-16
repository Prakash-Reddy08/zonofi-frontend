import React from 'react';
import { render } from '@testing-library/react-native';

import CalendarCarousel from './calendar-carousel';

describe('CalendarCarousel', () => {
  it('should render successfully', () => {
    const { container } = render(<CalendarCarousel />);
    expect(container).toBeTruthy();
  });
});
