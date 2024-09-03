import { render } from '@testing-library/react';

import WeekList from './week-list';

describe('WeekList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<WeekList />);
    expect(baseElement).toBeTruthy();
  });
});
