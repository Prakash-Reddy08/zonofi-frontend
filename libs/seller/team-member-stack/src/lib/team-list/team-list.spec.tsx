import { render } from '@testing-library/react';

import TeamList from './team-list';

describe('TeamList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<TeamList />);
    expect(baseElement).toBeTruthy();
  });
});
