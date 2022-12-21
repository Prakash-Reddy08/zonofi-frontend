import { render } from '@testing-library/react';

import TeamHeader from './team-header';

describe('TeamHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<TeamHeader />);
    expect(baseElement).toBeTruthy();
  });
});
