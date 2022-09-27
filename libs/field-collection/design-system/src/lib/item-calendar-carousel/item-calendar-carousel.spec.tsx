import React from 'react';
import { render } from '@testing-library/react-native';

import ItemCalendarCarousel from './item-calendar-carousel';

describe('ItemCalendarCarousel', () => {
  it('should render successfully', () => {
    const { container } = render(<ItemCalendarCarousel />);
    expect(container).toBeTruthy();
  });
});
