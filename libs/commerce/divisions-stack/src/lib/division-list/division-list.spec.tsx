import { render } from '@testing-library/react';

import DivisionList from './division-list';

describe('DivisionList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<DivisionList />);
    expect(baseElement).toBeTruthy();
  });
});
