import React from 'react';
import { render } from '@testing-library/react-native';

import CalendarCard from './calendar-card';

describe('CalendarCard', () => {
  it('should render successfully', () => {
    const { container } = render(<CalendarCard />);
    expect(container).toBeTruthy();
  });
});
